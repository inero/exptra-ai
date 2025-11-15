import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';

const firebaseConfig = {
  apiKey: 'AIzaSyD6CQ7RC6CPWnf75TTxkSwFH6QAOyaNNe4',
  authDomain: 'fir-auth-aaa2e.firebaseapp.com',
  projectId: 'fir-auth-aaa2e',
  storageBucket: 'fir-auth-aaa2e.appspot.com',
  messagingSenderId: '904217172879',
  appId: '1:904217172879:web:b39b700ac2266d642d89fa',
};

export {auth, firestore, storage, firebaseConfig};
export default firebaseConfig;
