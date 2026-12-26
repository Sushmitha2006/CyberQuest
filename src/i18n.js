import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: { translation: {
    brand: 'CyberQuest', tagline: 'Learn to stay safe online',
    home: 'Home', dashboard: 'Dashboard', lessons: 'Learn', quiz: 'Play quiz',
    help: 'Emergency help', login: 'Login', signup: 'Sign up', logout: 'Log out',
    welcome: 'Welcome to CyberQuest', intro: 'Simple cybercrime awareness for everyone.',
    start: 'Start learning', learnTitle: 'Learn common online scams',
    lessonsIntro: 'Choose a topic. Read it or listen to it in your language.',
    voice: 'Listen', stop: 'Stop', takeQuiz: 'Take the safety quiz',
    points: 'Points', completed: 'Lessons', score: 'Your latest score',
    quizTitle: 'Spot the scam', submit: 'Check answer', next: 'Next question',
    correct: 'Correct! Well done.', wrong: 'Not quite. Read the safety tip below.',
    name: 'Full name', mobile: 'Mobile number', email: 'Email', password: 'Password',
    noAccount: "Don't have an account?", haveAccount: 'Already have an account?',
    create: 'Create account', loginNow: 'Login now', accountReady: 'Account created. Please log in.',
    emergencyTitle: 'Need help after a cyber fraud?',
    emergencyText: 'If you have lost money in an online financial fraud, contact 1930 immediately and report it at the National Cyber Crime Reporting Portal.',
    helpline: 'Cyber fraud helpline: 1930', portal: 'Open cybercrime.gov.in',
    dashboardIntro: 'Your learning at a glance', choose: 'Choose language',
    lesson1: 'Never share your OTP', lesson2: 'UPI payment safety', lesson3: 'Recognise fake job offers',
    lesson1body: 'A genuine bank employee will never ask you to tell them your OTP, UPI PIN or password. Do not share these details with anyone.',
    lesson2body: 'To receive money through UPI, you do not need to enter your UPI PIN. Check the receiver name and amount before approving a payment.',
    lesson3body: 'Be careful if a job offer asks you to pay a registration fee, share sensitive documents through unknown links, or promises a guaranteed job without an interview.',
    readMore: 'Read lesson', quizDone: 'Quiz completed', signInFirst: 'Please log in to save your quiz result.',
    loginError: 'Could not log in. Check your details and try again.', signupError: 'Could not create account. Check the details or use another email.',
    passwordHint: 'At least 8 characters'
  }},
  ta: { translation: {
    brand: 'சைபர் குவெஸ்ட்', tagline: 'இணையத்தில் பாதுகாப்பாக இருக்க கற்றுக்கொள்ளுங்கள்',
    home: 'முகப்பு', dashboard: 'முகப்புப் பலகை', lessons: 'கற்றுக்கொள்', quiz: 'வினாடி வினா',
    help: 'அவசர உதவி', login: 'உள்நுழை', signup: 'பதிவு செய்', logout: 'வெளியேறு',
    welcome: 'சைபர் குவெஸ்டிற்கு வரவேற்கிறோம்', intro: 'அனைவருக்கும் எளிய இணையக் குற்ற விழிப்புணர்வு.',
    start: 'கற்கத் தொடங்கு', learnTitle: 'பொதுவான இணைய மோசடிகளை அறிக',
    lessonsIntro: 'ஒரு தலைப்பைத் தேர்ந்தெடுக்கவும். படிக்கலாம் அல்லது கேட்கலாம்.',
    voice: 'கேள்', stop: 'நிறுத்து', takeQuiz: 'பாதுகாப்பு வினாடி வினா',
    points: 'புள்ளிகள்', completed: 'பாடங்கள்', score: 'சமீபத்திய மதிப்பெண்',
    quizTitle: 'மோசடியைக் கண்டறி', submit: 'பதிலைச் சரிபார்', next: 'அடுத்த கேள்வி',
    correct: 'சரியான பதில்! அருமை.', wrong: 'மீண்டும் முயற்சிக்கவும். கீழே உள்ள பாதுகாப்பு குறிப்பைப் படிக்கவும்.',
    name: 'முழுப் பெயர்', mobile: 'கைபேசி எண்', email: 'மின்னஞ்சல்', password: 'கடவுச்சொல்',
    noAccount: 'கணக்கு இல்லையா?', haveAccount: 'ஏற்கனவே கணக்கு உள்ளதா?',
    create: 'கணக்கை உருவாக்கு', loginNow: 'இப்போது உள்நுழை', accountReady: 'கணக்கு உருவாக்கப்பட்டது. உள்நுழையவும்.',
    emergencyTitle: 'இணைய மோசடி நடந்தால் உதவி வேண்டுமா?',
    emergencyText: 'இணையப் பண மோசடியில் பணத்தை இழந்தால் உடனே 1930 என்ற எண்ணை அழைத்து தேசிய இணையக் குற்றப் புகார் தளத்தில் புகார் அளிக்கவும்.',
    helpline: 'இணைய மோசடி உதவி எண்: 1930', portal: 'cybercrime.gov.in தளத்தைத் திற',
    dashboardIntro: 'உங்கள் கற்றல் விவரங்கள்', choose: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    lesson1: 'OTP-ஐ பகிர வேண்டாம்', lesson2: 'UPI பணப் பரிவர்த்தனை பாதுகாப்பு', lesson3: 'போலி வேலை வாய்ப்புகளை அறிதல்',
    lesson1body: 'உண்மையான வங்கி ஊழியர் உங்கள் OTP, UPI PIN அல்லது கடவுச்சொல்லைக் கேட்கமாட்டார். இந்த விவரங்களை யாரிடமும் பகிர வேண்டாம்.',
    lesson2body: 'UPI மூலம் பணம் பெற உங்கள் UPI PIN உள்ளிடத் தேவையில்லை. பணம் செலுத்துவதற்கு முன் பெறுநரின் பெயரையும் தொகையையும் சரிபார்க்கவும்.',
    lesson3body: 'வேலைக்காக முன்பணம் கேட்பது, தெரியாத இணைப்பில் ஆவணங்களைக் கேட்பது அல்லது நேர்முகத் தேர்வு இல்லாமல் உறுதியான வேலை எனக் கூறுவது சந்தேகத்திற்குரியது.',
    readMore: 'பாடத்தைப் படி', quizDone: 'வினாடி வினா முடிந்தது', signInFirst: 'மதிப்பெண்ணைச் சேமிக்க உள்நுழையவும்.',
    loginError: 'உள்நுழைய முடியவில்லை. விவரங்களைச் சரிபார்க்கவும்.', signupError: 'கணக்கை உருவாக்க முடியவில்லை. விவரங்களைச் சரிபார்க்கவும்.',
    passwordHint: 'குறைந்தது 8 எழுத்துகள்'
  }},
  hi: { translation: {
    brand: 'साइबरक्वेस्ट', tagline: 'इंटरनेट पर सुरक्षित रहना सीखें',
    home: 'होम', dashboard: 'डैशबोर्ड', lessons: 'सीखें', quiz: 'क्विज़ खेलें',
    help: 'आपातकालीन सहायता', login: 'लॉग इन', signup: 'साइन अप', logout: 'लॉग आउट',
    welcome: 'साइबरक्वेस्ट में आपका स्वागत है', intro: 'सभी के लिए आसान साइबर अपराध जागरूकता।',
    start: 'सीखना शुरू करें', learnTitle: 'आम ऑनलाइन धोखाधड़ी के बारे में जानें',
    lessonsIntro: 'एक विषय चुनें। इसे पढ़ें या अपनी भाषा में सुनें।',
    voice: 'सुनें', stop: 'रोकें', takeQuiz: 'सुरक्षा क्विज़ दें',
    points: 'अंक', completed: 'पाठ', score: 'आपका पिछला स्कोर',
    quizTitle: 'धोखाधड़ी पहचानें', submit: 'उत्तर जाँचें', next: 'अगला प्रश्न',
    correct: 'सही जवाब! बहुत अच्छा।', wrong: 'फिर कोशिश करें। नीचे दी गई सुरक्षा सलाह पढ़ें।',
    name: 'पूरा नाम', mobile: 'मोबाइल नंबर', email: 'ईमेल', password: 'पासवर्ड',
    noAccount: 'खाता नहीं है?', haveAccount: 'पहले से खाता है?',
    create: 'खाता बनाएँ', loginNow: 'अभी लॉग इन करें', accountReady: 'खाता बन गया। कृपया लॉग इन करें।',
    emergencyTitle: 'साइबर धोखाधड़ी के बाद मदद चाहिए?',
    emergencyText: 'यदि ऑनलाइन वित्तीय धोखाधड़ी में पैसे खो गए हैं, तो तुरंत 1930 पर कॉल करें और राष्ट्रीय साइबर अपराध पोर्टल पर शिकायत दर्ज करें।',
    helpline: 'साइबर धोखाधड़ी हेल्पलाइन: 1930', portal: 'cybercrime.gov.in खोलें',
    dashboardIntro: 'आपकी सीखने की जानकारी', choose: 'भाषा चुनें',
    lesson1: 'OTP कभी साझा न करें', lesson2: 'UPI भुगतान सुरक्षा', lesson3: 'नकली नौकरी के प्रस्ताव पहचानें',
    lesson1body: 'बैंक कर्मचारी कभी भी आपका OTP, UPI PIN या पासवर्ड नहीं माँगते। ये जानकारी किसी के साथ साझा न करें।',
    lesson2body: 'UPI से पैसे प्राप्त करने के लिए UPI PIN डालने की आवश्यकता नहीं होती। भुगतान से पहले नाम और राशि जाँचें।',
    lesson3body: 'नौकरी के लिए पहले पैसे माँगना, अनजान लिंक से दस्तावेज़ माँगना या बिना इंटरव्यू नौकरी की गारंटी देना संदिग्ध है।',
    readMore: 'पाठ पढ़ें', quizDone: 'क्विज़ पूरा हुआ', signInFirst: 'स्कोर सेव करने के लिए लॉग इन करें।',
    loginError: 'लॉग इन नहीं हुआ। विवरण जाँचें और फिर कोशिश करें।', signupError: 'खाता नहीं बना। विवरण जाँचें या दूसरा ईमेल इस्तेमाल करें।',
    passwordHint: 'कम से कम 8 अक्षर'
  }}
}

i18n.use(initReactI18next).init({
  resources, lng: localStorage.getItem('cq-language') || 'en',
  fallbackLng: 'en', interpolation: { escapeValue: false }
})
export default i18n
