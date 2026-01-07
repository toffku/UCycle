import { initializeApp } from "firebase/app";
import { get, getDatabase, ref, set } from "firebase/database";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { firebaseConfig } from "../../firebaseConfig";

export default function RootLayout() {
  const firebase = initializeApp(firebaseConfig);
  const [data, setData] = useState("");

  const writeUserData = () => {
    const db = getDatabase(firebase);
    set(ref(db, "users"), {
      username: "testuser",
      email: "testuser@example.com",
    });
  };

  const readUserData = () => {
    const db = getDatabase(firebase);
    const userRef = ref(db, "users");
    // Read user data from the database
    get(userRef).then((snapshot) => {
      if (snapshot.exists()) {
        setData(JSON.stringify(snapshot.val()));
        console.log(data);
      } else {
        console.log("No data available");
      }
    });
  };

  return (
    <>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <TouchableOpacity
          onPress={() => {
            writeUserData();
            readUserData();
          }}
          style={{
            paddingVertical: 20,
            paddingHorizontal: 10,
            backgroundColor: "#ddd",
            alignItems: "center",
            borderRadius: 5,
          }}
        >
          <Text>Write to database</Text>
        </TouchableOpacity>
        <View style={{ height: 40 }} />
        <Text>{data}</Text>
      </View>
    </>
  );
}
