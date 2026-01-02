import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Platform,
    Alert,
    KeyboardAvoidingView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUserStore, EmergencyContact } from '@/stores/useUserStore';
import { Colors } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { translations } from '@/constants/translations';

export default function ProfileScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const { profile, setProfile, setLanguage, addContact, removeContact } = useUserStore();
    const t = translations[profile.language];

    const [formName, setFormName] = useState(profile.fullName);
    const [formPhone, setFormPhone] = useState(profile.phoneNumber);
    const [formBlood, setFormBlood] = useState(profile.bloodType);
    const [formAllergies, setFormAllergies] = useState(profile.allergies.join(', '));
    const [formConditions, setFormConditions] = useState(profile.conditions.join(', '));

    // Sync local state with store when profile changes (e.g. initial load)
    useEffect(() => {
        setFormName(profile.fullName);
        setFormPhone(profile.phoneNumber);
        setFormBlood(profile.bloodType);
        setFormAllergies(profile.allergies.join(', '));
        setFormConditions(profile.conditions.join(', '));
    }, []); // Run once on mount to load initial data

    const handleSave = () => {
        const allergiesList = formAllergies.split(',').map(s => s.trim()).filter(Boolean);
        const conditionsList = formConditions.split(',').map(s => s.trim()).filter(Boolean);

        setProfile({
            fullName: formName,
            phoneNumber: formPhone,
            bloodType: formBlood,
            allergies: allergiesList,
            conditions: conditionsList,
        });
        Alert.alert(t.saved_alert, t.saved_message);
    };

    const handleAddContact = () => {
        // Simple prompt for MVP. Enhancements: Modal or separate screen.
        if (Platform.OS === 'web') {
            const name = prompt(t.contact_name_prompt);
            if (!name) return;
            const phone = prompt(t.contact_phone_prompt);
            if (!phone) return;
            addContact({ id: Date.now().toString(), name, phone, relation: t.family_relation });
        } else {
            // Native placeholder - ideally use a Modal.
            // For MVP speed, we'll just add a dummy and let user edit
            // Or better: Alert.prompt is iOS only.
            // Let's just add a placeholder for now to demonstrate UI
            addContact({ id: Date.now().toString(), name: t.new_contact, phone: '', relation: t.relation });
        }
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.header}>
                        <View style={{ flex: 1, marginRight: 15 }}>
                            <Text
                                style={[styles.title, { color: theme.text }]}
                                adjustsFontSizeToFit
                                numberOfLines={1}
                            >
                                {t.profile_title}
                            </Text>
                        </View>
                        <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
                            <Text style={styles.saveButtonText}>{t.save}</Text>
                        </TouchableOpacity>
                    </View>

                    {/* LANGUAGE SELECTION */}
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.icon }]}>{t.language_selection}</Text>
                        <View style={styles.languageContainer}>
                            <TouchableOpacity
                                onPress={() => setLanguage('ka')}
                                style={[styles.langBtn, profile.language === 'ka' && styles.langBtnActive]}
                            >
                                <Text style={[styles.langBtnText, profile.language === 'ka' && styles.langBtnTextActive]}>GE (KA)</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => setLanguage('en')}
                                style={[styles.langBtn, profile.language === 'en' && styles.langBtnActive]}
                            >
                                <Text style={[styles.langBtnText, profile.language === 'en' && styles.langBtnTextActive]}>EN</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* PERSONAL INFO */}
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: theme.icon }]}>{t.personal_info}</Text>
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
                            placeholder={t.full_name}
                            placeholderTextColor={theme.icon}
                            value={formName}
                            onChangeText={setFormName}
                        />
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
                            placeholder={t.phone_number}
                            placeholderTextColor={theme.icon}
                            keyboardType="phone-pad"
                            value={formPhone}
                            onChangeText={setFormPhone}
                        />
                    </View>

                    {/* MEDICAL INFO */}
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: 'red' }]}>{t.medical_data}</Text>
                        <View style={styles.row}>
                            <View style={{ flex: 1, marginRight: 10 }}>
                                <Text style={{ color: theme.icon, marginBottom: 5 }}>{t.blood_type}</Text>
                                <TextInput
                                    style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
                                    placeholder="A+"
                                    placeholderTextColor={theme.icon}
                                    value={formBlood}
                                    onChangeText={setFormBlood}
                                />
                            </View>
                        </View>

                        <Text style={{ color: theme.icon, marginBottom: 5, marginTop: 10 }}>{t.allergies}</Text>
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
                            placeholder={t.allergies_placeholder}
                            placeholderTextColor={theme.icon}
                            value={formAllergies}
                            onChangeText={setFormAllergies}
                        />

                        <Text style={{ color: theme.icon, marginBottom: 5, marginTop: 10 }}>{t.conditions}</Text>
                        <TextInput
                            style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
                            placeholder={t.conditions_placeholder}
                            placeholderTextColor={theme.icon}
                            value={formConditions}
                            onChangeText={setFormConditions}
                        />
                    </View>

                    {/* EMERGENCY CONTACTS */}
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={[styles.sectionTitle, { color: theme.icon }]}>{t.emergency_contacts}</Text>
                            <TouchableOpacity onPress={handleAddContact}>
                                <IconSymbol name="plus.circle.fill" size={24} color={theme.tint} />
                            </TouchableOpacity>
                        </View>

                        {profile.emergencyContacts.map((contact) => (
                            <View key={contact.id} style={[styles.contactCard, { backgroundColor: '#2A2A2A' }]}>
                                <View style={styles.contactIcon}>
                                    <IconSymbol name="phone.fill" size={20} color="#fff" />
                                </View>
                                <View style={{ flex: 1, marginLeft: 10 }}>
                                    <Text style={{ color: '#fff', fontWeight: 'bold' }}>{contact.name}</Text>
                                    <Text style={{ color: '#ccc' }}>{contact.phone || t.no_phone}</Text>
                                </View>
                                <TouchableOpacity onPress={() => removeContact(contact.id)}>
                                    <IconSymbol name="trash.fill" size={20} color="red" />
                                </TouchableOpacity>
                            </View>
                        ))}
                        {profile.emergencyContacts.length === 0 && (
                            <Text style={{ color: theme.icon, fontStyle: 'italic' }}>{t.no_contacts}</Text>
                        )}
                    </View>

                    <View style={{ height: 100 }} />
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        width: '100%',
    },
    title: {
        fontSize: 22,
        fontWeight: '800',
    },
    saveButton: {
        backgroundColor: '#007AFF',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        minWidth: 80, // Ensure it's tappable but constrained
        alignItems: 'center',
    },
    saveButtonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 14,
    },
    section: {
        marginBottom: 30,
        backgroundColor: 'rgba(255,255,255,0.05)',
        padding: 15,
        borderRadius: 15,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 10,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    input: {
        borderWidth: 1,
        borderRadius: 10,
        padding: 12,
        fontSize: 16,
        marginBottom: 10,
        backgroundColor: 'rgba(0,0,0,0.2)',
    },
    row: {
        flexDirection: 'row',
    },
    contactCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
    },
    contactIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#007AFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    languageContainer: {
        flexDirection: 'row',
        gap: 10,
        marginTop: 5,
    },
    langBtn: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.2)',
    },
    langBtnActive: {
        backgroundColor: '#007AFF',
        borderColor: '#007AFF',
    },
    langBtnText: {
        color: '#fff',
        fontWeight: '600',
        opacity: 0.6,
    },
    langBtnTextActive: {
        opacity: 1,
    }
});
