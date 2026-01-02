export type TranslationKeys =
    | 'medical'
    | 'fire'
    | 'rescue'
    | 'hold_to_call'
    | 'profile_title'
    | 'save'
    | 'personal_info'
    | 'full_name'
    | 'phone_number'
    | 'medical_data'
    | 'blood_type'
    | 'allergies'
    | 'conditions'
    | 'emergency_contacts'
    | 'no_contacts'
    | 'saved_alert'
    | 'saved_message'
    | 'gps_locked'
    | 'searching_gps'
    | 'locating'
    | 'accuracy'
    | 'transmitting'
    | 'dispatcher_notified'
    | 'language_selection'
    | 'call_112_btn'
    | 'done_btn'
    | 'misuse_warning'
    | 'contact_name_prompt'
    | 'contact_phone_prompt'
    | 'family_relation'
    | 'new_contact'
    | 'relation'
    | 'allergies_placeholder'
    | 'conditions_placeholder'
    | 'no_phone';

export const translations: Record<'en' | 'ka', Record<TranslationKeys, string>> = {
    en: {
        medical: 'MEDICAL',
        fire: 'FIRE',
        rescue: 'RESCUE',
        hold_to_call: 'HOLD TO CALL',
        profile_title: 'Medical ID',
        save: 'Save',
        personal_info: 'Personal Info',
        full_name: 'Full Name',
        phone_number: 'Phone Number',
        medical_data: 'Medical Data (Visible to EMS)',
        blood_type: 'Blood Type',
        allergies: 'Allergies (comma separated)',
        conditions: 'Chronic Conditions',
        emergency_contacts: 'Emergency Contacts',
        no_contacts: 'No contacts added.',
        saved_alert: 'Saved',
        saved_message: 'Your emergency profile has been updated.',
        gps_locked: 'GPS Locked',
        searching_gps: 'Searching GPS...',
        locating: 'Locating...',
        accuracy: 'Accuracy',
        transmitting: 'Transmitting Emergency Packet...',
        dispatcher_notified: 'DISPATCHER NOTIFIED',
        language_selection: 'Language',
        call_112_btn: 'Call 112',
        done_btn: 'Done',
        misuse_warning: 'Hold button for 3 seconds to activate. Misuse is punishable by law.',
        contact_name_prompt: 'Contact Name',
        contact_phone_prompt: 'Contact Phone',
        family_relation: 'Family',
        new_contact: 'New Contact',
        relation: 'Relation',
        allergies_placeholder: 'Peanuts, Penicillin...',
        conditions_placeholder: 'Asthma, Diabetes...',
        no_phone: 'No phone',
    },
    ka: {
        medical: 'სასწრაფო',
        fire: 'სახანძრო',
        rescue: 'სამაშველო',
        hold_to_call: 'გააჩერეთ დასარეკად',
        profile_title: 'სამედიცინო ბარათი',
        save: 'შენახვა',
        personal_info: 'პირადი ინფორმაცია',
        full_name: 'სახელი და გვარი',
        phone_number: 'ტელეფონის ნომერი',
        medical_data: 'სამედიცინო მონაცემები',
        blood_type: 'სისხლის ჯგუფი',
        allergies: 'ალერგიები',
        conditions: 'ქრონიკული დაავადებები',
        emergency_contacts: 'საკონტაქტო პირები',
        no_contacts: 'კონტაქტები არ არის დამატებული',
        saved_alert: 'შენახულია',
        saved_message: 'თქვენი პროფილი წარმატებით განახლდა.',
        gps_locked: 'GPS ჩართულია',
        searching_gps: 'GPS-ის ძებნა...',
        locating: 'მდებარეობის დადგენა...',
        accuracy: 'სიზუსტე',
        transmitting: 'ინფორმაცია იგზავნება...',
        dispatcher_notified: 'დისპეტჩერი ინფორმირებულია',
        language_selection: 'ენა',
        call_112_btn: 'დარეკვა 112',
        done_btn: 'დასრულება',
        misuse_warning: 'გააჩერეთ ღილაკი 3 წამის განმავლობაში. ცრუ გამოძახება ისჯება კანონით.',
        contact_name_prompt: 'საკონტაქტო პირის სახელი',
        contact_phone_prompt: 'საკონტაქტო პირის ნომერი',
        family_relation: 'ოჯახის წევრი',
        new_contact: 'ახალი კონტაქტი',
        relation: 'ნათესაობა',
        allergies_placeholder: 'თხილი, პენიცილინი...',
        conditions_placeholder: 'ასთმა, დიაბეტი...',
        no_phone: 'ნომერი არ არის',
    }
};
