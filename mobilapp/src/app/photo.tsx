import { useState } from 'react';
import { View, Button, Image, StyleSheet, Alert, Text } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function Photo() {
    const [imageUri, setImageUri] = useState<string | null>(null);

    const takePhoto = async () => {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        // Jogosultság ellenőrzése
        if (status !== 'granted') {
            Alert.alert('Permission denied', 'Camera permission is required to take photos.');
            return;
        }
        // Kamera megnyitása és fénykép készítése
        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [4, 3],
        });
        // Eredmény ellenőrzése és URI beállítása
        if (!result.canceled && result.assets.length > 0) {
            setImageUri(result.assets[0].uri);
        }
    };

    // Galéria megnyitása és fénykép kiválasztása
    const pickImage = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission denied', 'Media library permission is required to select images.');
            return;
        }
        const result = await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true,
            aspect: [4, 3],
        });
        if (!result.canceled && result.assets.length > 0) {
            setImageUri(result.assets[0].uri);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.buttonContainer}>
            <Button title="Kamera" onPress={takePhoto} />
            <Button title="Galéria" onPress={pickImage} />
            </View>
            <Text style={{ marginTop: 10, color: 'white' }}>Készített fénykép:</Text>
            {imageUri && <Image source={{ uri: imageUri }} style={styles.image} />}
            <Button title="Feltöltés"
                disabled={!imageUri}
                onPress={() => Alert.alert('Feltöltés', 'A fénykép feltöltése folyamatban...')} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image: {
        width: 200,
        height: 200,
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: 10,
        justifyContent: 'space-between',
    },
});