import { db } from "../firebase-config.js";
import {
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// تسجيل زيارة
export async function trackVisit() {
  await addDoc(collection(db, "visits"), {
    time: serverTimestamp()
  });
}

// إضافة للسلة
export async function trackAddToCart(product) {
  await addDoc(collection(db, "cart"), {
    title: product.title,
    price: product.price,
    time: serverTimestamp()
  });
}

// بدء الدفع
export async function trackCheckout(cart, total) {
  await addDoc(collection(db, "checkout"), {
    items: cart,
    total: total,
    time: serverTimestamp()
  });
}

// تأكيد الطلب
export async function trackOrder(cart, total) {
  await addDoc(collection(db, "orders"), {
    items: cart,
    total: total,
    time: serverTimestamp()
  });
}