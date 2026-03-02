import React from "react";
import { StyleSheet, FlatList, Text, View, DevSettings } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {Ionicons, FontAwesome} from "@expo/vector-icons";
import { HeaderTitle } from "@react-navigation/elements";

type NotificationItem = {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "task" | "customer";
};

const DATA: NotificationItem[] = [
  {
    id: "1",
    title: "Bước 1 Xác định nhu cầu khách hàng",
    description: "Vũ Văn Hoàng sắp đến hạn lúc 01/08/2020 9:00",
    time: "20/08/2020, 06:00",
    type: "task",
  },
  {
    id: "2",
    title: "Bạn có khách hàng mới!",
    description: "Chúc mừng bạn, bạn có khách hàng mới.",
    time: "20/08/2020, 06:00",
    type: "customer",
  },
  {
    id: "3",
    title: "Công việc đã quá hạn",
    description: "Bạn có 17 công việc bị quá hạn.",
    time: "20/08/2020, 06:00",
    type: "task",
  },

  {
    id: "4",
    title: "khách hàng được chia sẻ bị trùng",
    description: "Rất tiếc khách hàng được chia sẻ đã tồn tại trên hệ thống Vui lòng chia sẻ khách hàng ",
    time: "20/08/2020, 06:00",
    type: "customer",
  },

  {
    id:"5",
    title: "Công việc sắp đến hạn trong hôm nay",
    description: "Bạn có 17 công việc sắp đến hạn trong hôm nay",
    time:"20/08/2020, 06: 00",
    type: "task",
  },

  {
    id:"6",
    title:"công việc đã quá hạn",
    description:"Bạn có 17 công việc bị quá hạn.Hãy kiểm tra và lên kế hoạch hoàn thiện công việc ",
    time:"20/08/2020, 06:00",
    type:"task",
  },
];

const Item = ({ item }: { item: NotificationItem }) => (
  <View style={styles.card}>
    <View style={styles.iconWrapper}>
      {item.type === "task" ? (
        <Ionicons name="checkmark" size={18} color="#fff" />
      ) : (
        <FontAwesome name="users" size={16} color="#fff" />
      )}
    </View>

    <View style={{ flex: 1 }}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
      <Text style={styles.time}>{item.time}</Text>
    </View>
  </View>
);

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Thông báo</Text>
      </View>
      <FlatList
        data={DATA}
        renderItem={({ item }) => <Item item={item} />}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  card: {
    flexDirection: "row",
    padding: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  header: {
    padding: 15,
    backgroundColor: "#fff",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  headerTitle: {
    fontSize:18,
    fontWeight:"bold",
  },
  iconWrapper: {
    width: 40,
    height: 40,
    backgroundColor: "#518ae4",
    borderRadius: 20,
    marginRight: 10,
    justifyContent:"center",
    alignItems: "center",
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
  },
  description: {
    color: "#555",
    marginVertical: 4,
  },
  time: {
    fontSize: 12,
    color: "#888",
  },
});