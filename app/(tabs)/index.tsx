import { CameraView, useCameraPermissions } from "expo-camera";
import { useRef, useState } from "react";
import {
  Button,
  Image,
  StatusBar,
  StyleSheet, // Tambahkan Image untuk menampilkan hasil foto
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import profilPictureFriend from "../../assets/images/aqila.jpeg";

export default function App() {
  const cameraRef = useRef<any>(null);
  const [facing, setFacing] = useState<"front" | "back">("back");
  const [permission, requestPermission] = useCameraPermissions();
  const [photoUri, setPhotoUri] = useState<string | null>(null); // State untuk simpan foto sementara
  const [caption, setCaption] = useState<string>("");

  const friends = [
    {
      id: 1,
      username: "aqila",
    },
    {
      id: 2,
      username: "imam",
    },
    {
      id: 3,
      username: "fazri",
    },
    {
      id: 4,
      username: "panji",
    },
    {
      id: 5,
      username: "rizqi",
    },
  ];

  if (!permission) {
    return (
      <View style={styles.container}>
        <Text style={{ color: "#fff" }}>Memuat Kamera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.containerCenter}>
        <Button onPress={requestPermission} title="Grant Permission" />
      </View>
    );
  }

  const takePhoto = async () => {
    // Pastikan cameraRef tidak null dan sedang aktif
    if (cameraRef.current) {
      try {
        const options = { quality: 0.8, skipProcessing: false };
        const photo = await cameraRef.current.takePictureAsync(options);
        console.log("Foto berhasil diambil:", photo.uri);
        setPhotoUri(photo.uri); // Simpan URI ke state
      } catch (error) {
        console.log("Gagal mengambil foto:", error);
      }
    }
  };

  const toggleCameraFacing = () => {
    setFacing((current) => (current === "back" ? "front" : "back"));
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />

      {/* Container Teman (Locket Style) */}
      <View style={styles.containerFriends}>
        {friends.map((item) => {
          return (
            <View style={styles.friend} key={item.id}>
              <Image
                source={profilPictureFriend}
                style={styles.profilPictureStatus}
              />
              <Text style={{ color: "white" }}>{item.username}</Text>
            </View>
          );
        })}

        {/* Tempat list teman nanti */}
      </View>

      {/* Frame Kamera / Preview Foto */}
      <View style={styles.frameCamera}>
        {photoUri ? (
          // Jika foto sudah diambil, tampilkan gambarnya
          <Image source={{ uri: photoUri }} style={styles.camera} />
        ) : (
          // Jika belum, tampilkan kamera aktif (Jangan lupa pasang REF di sini)
          <CameraView style={styles.camera} facing={facing} ref={cameraRef} />
        )}
      </View>

      {/* Tools Input dan Tombol Flip */}
      <View style={styles.containerTools}>
        <Button onPress={toggleCameraFacing} title="Flip" color="#FF9500" />
        <TextInput
          style={styles.input}
          placeholder="Add caption..."
          placeholderTextColor="#a1a1aa"
          value={caption}
          onChangeText={setCaption}
        />
        {photoUri && (
          <Button
            onPress={() => setPhotoUri(null)}
            title="Reset"
            color="#ef4444"
          />
        )}
      </View>

      {/* Tombol Shutter */}
      {!photoUri && (
        <TouchableOpacity style={styles.cameraShutter} onPress={takePhoto} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#18181b",
    alignItems: "center",
    padding: 10,
    paddingTop: 40,
    gap: 16,
  },
  containerCenter: {
    flex: 1,
    backgroundColor: "#18181b",
    justifyContent: "center",
    alignItems: "center",
  },
  containerFriends: {
    width: "100%",
    display: "flex",
    flexDirection: "row",
    alignItems: "stretch",
    justifyContent: "space-between",
    height: 80,
    borderRadius: 12,
    // backgroundColor: "#27272a",
  },
  friend: {
    width: 60,
    height: 60,
    borderRadius: 100,
    backgroundColor: "red",
    display: "flex",
    alignItems: "center",
  },
  profilPictureStatus: {
    width: 60,
    height: 60,
    borderRadius: 100,
  },
  frameCamera: {
    width: "100%",
    height: "50%",
    borderRadius: 24,
    backgroundColor: "#57534d",
    overflow: "hidden",
  },
  camera: {
    flex: 1,
  },
  containerTools: {
    width: "100%",
    height: 50,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#27272a",
    paddingHorizontal: 10,
  },
  input: {
    flex: 1,
    color: "#fff",
    marginHorizontal: 10,
    fontSize: 16,
  },
  cameraShutter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#facc15",
    borderWidth: 6,
    borderColor: "#fff",
  },
});
