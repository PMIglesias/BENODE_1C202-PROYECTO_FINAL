import { collection, getDocs, getDoc, doc, addDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../config/firebase.js';

const collectionName = 'products';

export class ProductModel {
  static async getAll() {
    const querySnapshot = await getDocs(collection(db, collectionName));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  static async getById(id) {
    const docRef = doc(db, collectionName, id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  }

  static async create(data) {
    const docRef = await addDoc(collection(db, collectionName), data);
    return { id: docRef.id, ...data };
  }

  static async delete(id) {
    const docRef = doc(db, collectionName, id);
    await deleteDoc(docRef);
    return id;
  }
}
