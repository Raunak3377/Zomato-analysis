const { onCall, HttpsError } = require('firebase-functions/v2/https');
const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const { initializeApp } = require('firebase-admin/app');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');

initializeApp();
const db = getFirestore();

exports.createFeePlan = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Authentication is required.');
  }

  const { student_id, total_fee, discount = 0, installment_count = 1 } = request.data;
  const uid = request.auth.uid;

  if (!student_id || !Number.isFinite(total_fee) || !Number.isFinite(discount) || !Number.isInteger(installment_count) || installment_count < 1) {
    throw new HttpsError('invalid-argument', 'Invalid fee plan payload.');
  }

  const final_fee = total_fee - discount;
  if (final_fee < 0) throw new HttpsError('invalid-argument', 'Final fee cannot be negative.');

  const perInstallment = Number((final_fee / installment_count).toFixed(2));
  let remainder = Number((final_fee - perInstallment * installment_count).toFixed(2));

  const feePlanRef = db.collection('users').doc(uid).collection('fee_plans').doc();
  const batch = db.batch();

  batch.set(feePlanRef, {
    student_id,
    total_fee,
    discount,
    final_fee,
    installment_count,
    created_at: FieldValue.serverTimestamp()
  });

  const today = new Date();
  for (let i = 0; i < installment_count; i += 1) {
    const due = new Date(today.getFullYear(), today.getMonth() + i, today.getDate());
    const amount = i === installment_count - 1 ? Number((perInstallment + remainder).toFixed(2)) : perInstallment;
    const ref = db.collection('users').doc(uid).collection('installments').doc();
    batch.set(ref, {
      student_id,
      due_date: due.toISOString(),
      amount,
      status: 'unpaid',
      created_at: FieldValue.serverTimestamp()
    });
  }

  await batch.commit();
  return { fee_plan_id: feePlanRef.id, final_fee };
});

exports.applyPayment = onDocumentCreated('users/{userId}/payments/{paymentId}', async (event) => {
  const payment = event.data.data();
  if (!payment) return;

  const { userId } = event.params;
  const { student_id, amount } = payment;

  if (!student_id || !Number.isFinite(amount)) return;

  let remaining = Number(amount);
  const installmentsSnap = await db
    .collection('users')
    .doc(userId)
    .collection('installments')
    .where('student_id', '==', student_id)
    .where('status', 'in', ['unpaid', 'partial'])
    .orderBy('due_date', 'asc')
    .get();

  const batch = db.batch();
  installmentsSnap.docs.forEach((docSnap) => {
    if (remaining <= 0) return;

    const current = Number(docSnap.data().amount || 0);
    if (remaining >= current) {
      remaining = Number((remaining - current).toFixed(2));
      batch.update(docSnap.ref, { amount: 0, status: 'paid', updated_at: FieldValue.serverTimestamp() });
    } else {
      const newAmount = Number((current - remaining).toFixed(2));
      remaining = 0;
      batch.update(docSnap.ref, { amount: newAmount, status: 'partial', updated_at: FieldValue.serverTimestamp() });
    }
  });

  await batch.commit();
});
