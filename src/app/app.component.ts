import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type Language = 'en' | 'hi' | 'mr';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  language: Language = 'en';

  readonly copy = {
    en: {
      navHome: 'Home', navAbout: 'About', navServices: 'Services', navContact: 'Contact',
      eyebrow: 'VEDIC ASTROLOGY • PERSONAL CONSULTATION',
      heroTitle: 'Find clarity through the wisdom of Vedic Astrology.',
      heroText: 'Thoughtful, personalized astrological guidance for life’s important questions.',
      primaryCta: 'Enquire on WhatsApp', secondaryCta: 'Explore services',
      experience: '12 years of experience',
      experienceNote: 'Guidance shaped by years of practice',
      location: 'Based in Panvel',
      locationNote: 'Serving Panvel and Navi Mumbai',
      aboutEyebrow: 'MEET YOUR ASTROLOGER',
      aboutTitle: 'A personal approach to Vedic Astrology',
      aboutText: 'Vivek Joshi brings approximately 12 years of experience in the field of Vedic Astrology. He offers individual consultations with a focus on listening carefully, understanding each person’s questions, and explaining astrological perspectives in a clear and approachable way.',
      aboutNote: 'Consultations are available in English, Hindi and Marathi.',
      servicesEyebrow: 'HOW WE CAN HELP',
      servicesTitle: 'Astrology services',
      servicesText: 'Explore the consultation areas offered by Vivek Joshi.',
      whyTitle: 'Why connect with Vivek?',
      whyText: 'A welcoming, personal consultation experience built around your questions.',
      whyOneTitle: 'Experience', whyOneText: 'Approximately 12 years of experience in Vedic Astrology.',
      whyTwoTitle: 'Personal attention', whyTwoText: 'Consultations focused on your individual questions and circumstances.',
      whyThreeTitle: 'Three languages', whyThreeText: 'Communicate in English, Hindi or Marathi.',
      contactEyebrow: 'GET IN TOUCH',
      contactTitle: 'Start a conversation',
      contactText: 'Contact Vivek to ask about a consultation or the services available.',
      officeLabel: 'Registered office',
      officeAddress: 'Office address to be updated, Panvel, Maharashtra',
      officeNote: 'The exact address will be added after confirmation.',
      whatsappLabel: 'WhatsApp enquiries',
      whatsappNote: 'Replace the placeholder number before publishing.',
      footerLine: 'Vedic Astrology by Vivek Joshi',
      footerDisclaimer: 'Astrology consultations offer traditional perspectives and should not replace professional medical, legal or financial advice.',
      services: [
        ['Kundli / Birth Chart Analysis', 'Understand the traditional astrological interpretation of your birth chart.'],
        ['Marriage & Horoscope Matching', 'Explore traditional horoscope compatibility for marriage.'],
        ['Career & Business Guidance', 'Discuss career and business questions through a Vedic astrology perspective.'],
        ['Love & Relationship Guidance', 'Explore relationship questions in a personal consultation.'],
        ['Marriage Predictions', 'Discuss marriage-related questions through traditional astrological methods.'],
        ['Numerology', 'Explore numerology-based interpretations and guidance.'],
        ['Gemstone Consultation', 'Discuss traditional gemstone recommendations and their significance.'],
        ['Vastu Consultation', 'Explore traditional Vastu principles for your space.'],
        ['Dosha Analysis', 'Discuss traditional analysis of doshas such as Mangal Dosha and Kaal Sarp Dosha.'],
        ['Puja & Remedies', 'Learn about traditional puja practices and suggested remedies.']
      ]
    },
    hi: {
      navHome: 'होम', navAbout: 'परिचय', navServices: 'सेवाएँ', navContact: 'संपर्क',
      eyebrow: 'वैदिक ज्योतिष • व्यक्तिगत परामर्श',
      heroTitle: 'वैदिक ज्योतिष के ज्ञान से जीवन के प्रश्नों को समझें।',
      heroText: 'जीवन के महत्वपूर्ण प्रश्नों के लिए विचारपूर्ण और व्यक्तिगत ज्योतिषीय मार्गदर्शन।',
      primaryCta: 'व्हाट्सऐप पर पूछें', secondaryCta: 'सेवाएँ देखें',
      experience: '12 वर्षों का अनुभव',
      experienceNote: 'वर्षों के अभ्यास से प्राप्त मार्गदर्शन',
      location: 'पनवेल में स्थित',
      locationNote: 'पनवेल और नवी मुंबई में सेवाएँ',
      aboutEyebrow: 'अपने ज्योतिषाचार्य से मिलें',
      aboutTitle: 'वैदिक ज्योतिष के प्रति व्यक्तिगत दृष्टिकोण',
      aboutText: 'विवेक जोशी को वैदिक ज्योतिष के क्षेत्र में लगभग 12 वर्षों का अनुभव है। वे व्यक्तिगत परामर्श प्रदान करते हैं और प्रत्येक व्यक्ति के प्रश्नों को ध्यान से समझकर ज्योतिषीय दृष्टिकोण सरल भाषा में समझाने पर ध्यान देते हैं।',
      aboutNote: 'परामर्श अंग्रेज़ी, हिंदी और मराठी में उपलब्ध हैं।',
      servicesEyebrow: 'हम कैसे सहायता कर सकते हैं',
      servicesTitle: 'ज्योतिष सेवाएँ',
      servicesText: 'विवेक जोशी द्वारा दी जाने वाली परामर्श सेवाएँ देखें।',
      whyTitle: 'विवेक से क्यों जुड़ें?',
      whyText: 'आपके प्रश्नों पर केंद्रित सहज और व्यक्तिगत परामर्श अनुभव।',
      whyOneTitle: 'अनुभव', whyOneText: 'वैदिक ज्योतिष के क्षेत्र में लगभग 12 वर्षों का अनुभव।',
      whyTwoTitle: 'व्यक्तिगत ध्यान', whyTwoText: 'आपके व्यक्तिगत प्रश्नों और परिस्थितियों पर केंद्रित परामर्श।',
      whyThreeTitle: 'तीन भाषाएँ', whyThreeText: 'अंग्रेज़ी, हिंदी या मराठी में बातचीत करें।',
      contactEyebrow: 'संपर्क करें',
      contactTitle: 'बातचीत शुरू करें',
      contactText: 'परामर्श या उपलब्ध सेवाओं के बारे में जानने के लिए विवेक से संपर्क करें।',
      officeLabel: 'पंजीकृत कार्यालय',
      officeAddress: 'कार्यालय का पता अपडेट किया जाएगा, पनवेल, महाराष्ट्र',
      officeNote: 'पुष्टि के बाद पूरा पता जोड़ा जाएगा।',
      whatsappLabel: 'व्हाट्सऐप पूछताछ',
      whatsappNote: 'वेबसाइट प्रकाशित करने से पहले असली नंबर जोड़ें।',
      footerLine: 'वेदिक एस्ट्रोलॉजी बाय विवेक जोशी',
      footerDisclaimer: 'ज्योतिषीय परामर्श पारंपरिक दृष्टिकोण प्रदान करते हैं। इन्हें पेशेवर चिकित्सा, कानूनी या वित्तीय सलाह का विकल्प न मानें।',
      services: [
        ['कुंडली / जन्मपत्री विश्लेषण', 'अपनी जन्मपत्री की पारंपरिक ज्योतिषीय व्याख्या समझें।'],
        ['विवाह एवं कुंडली मिलान', 'विवाह के लिए पारंपरिक कुंडली अनुकूलता पर परामर्श।'],
        ['करियर एवं व्यवसाय मार्गदर्शन', 'वैदिक ज्योतिष के दृष्टिकोण से करियर और व्यवसाय संबंधी प्रश्नों पर चर्चा।'],
        ['प्रेम एवं संबंध मार्गदर्शन', 'व्यक्तिगत परामर्श में संबंधों से जुड़े प्रश्नों पर चर्चा।'],
        ['विवाह संबंधी भविष्यफल', 'पारंपरिक ज्योतिषीय पद्धतियों से विवाह संबंधी प्रश्नों पर चर्चा।'],
        ['अंक ज्योतिष', 'अंक ज्योतिष पर आधारित व्याख्या और मार्गदर्शन।'],
        ['रत्न परामर्श', 'पारंपरिक रत्न सुझावों और उनके महत्व पर चर्चा।'],
        ['वास्तु परामर्श', 'अपने स्थान के लिए पारंपरिक वास्तु सिद्धांतों को समझें।'],
        ['दोष विश्लेषण', 'मंगल दोष और कालसर्प दोष जैसे दोषों के पारंपरिक विश्लेषण पर चर्चा।'],
        ['पूजा एवं उपाय', 'पारंपरिक पूजा पद्धतियों और सुझाए गए उपायों की जानकारी।']
      ]
    },
    mr: {
      navHome: 'मुख्यपृष्ठ', navAbout: 'परिचय', navServices: 'सेवा', navContact: 'संपर्क',
      eyebrow: 'वैदिक ज्योतिष • वैयक्तिक सल्ला',
      heroTitle: 'वैदिक ज्योतिषाच्या ज्ञानातून जीवनातील प्रश्न समजून घ्या.',
      heroText: 'जीवनातील महत्त्वाच्या प्रश्नांसाठी विचारपूर्वक आणि वैयक्तिक ज्योतिष मार्गदर्शन.',
      primaryCta: 'व्हॉट्सअॅपवर संपर्क करा', secondaryCta: 'सेवा पाहा',
      experience: '१२ वर्षांचा अनुभव',
      experienceNote: 'वर्षांच्या अभ्यासातून मिळालेले मार्गदर्शन',
      location: 'पनवेल येथे कार्यालय',
      locationNote: 'पनवेल आणि नवी मुंबई येथे सेवा',
      aboutEyebrow: 'आपल्या ज्योतिषांना भेटा',
      aboutTitle: 'वैदिक ज्योतिषाकडे वैयक्तिक दृष्टिकोन',
      aboutText: 'विवेक जोशी यांना वैदिक ज्योतिष क्षेत्रात सुमारे १२ वर्षांचा अनुभव आहे. ते वैयक्तिक सल्ला देतात आणि प्रत्येक व्यक्तीचे प्रश्न समजून घेऊन ज्योतिषशास्त्रीय दृष्टिकोन सोप्या भाषेत स्पष्ट करण्यावर भर देतात.',
      aboutNote: 'सल्ला इंग्रजी, हिंदी आणि मराठी भाषांमध्ये उपलब्ध आहे.',
      servicesEyebrow: 'आम्ही कशी मदत करू शकतो',
      servicesTitle: 'ज्योतिष सेवा',
      servicesText: 'विवेक जोशी यांच्याकडून उपलब्ध असलेल्या सल्ला सेवा पाहा.',
      whyTitle: 'विवेक यांच्याशी का संपर्क साधावा?',
      whyText: 'आपल्या प्रश्नांवर लक्ष केंद्रित करणारा आपुलकीचा आणि वैयक्तिक सल्ला.',
      whyOneTitle: 'अनुभव', whyOneText: 'वैदिक ज्योतिष क्षेत्रात सुमारे १२ वर्षांचा अनुभव.',
      whyTwoTitle: 'वैयक्तिक लक्ष', whyTwoText: 'आपले वैयक्तिक प्रश्न आणि परिस्थिती यांवर आधारित सल्ला.',
      whyThreeTitle: 'तीन भाषा', whyThreeText: 'इंग्रजी, हिंदी किंवा मराठीत संवाद साधा.',
      contactEyebrow: 'संपर्क साधा',
      contactTitle: 'संवाद सुरू करा',
      contactText: 'सल्ला किंवा उपलब्ध सेवांबद्दल जाणून घेण्यासाठी विवेक यांच्याशी संपर्क साधा.',
      officeLabel: 'नोंदणीकृत कार्यालय',
      officeAddress: 'कार्यालयाचा पत्ता अपडेट करायचा आहे, पनवेल, महाराष्ट्र',
      officeNote: 'पुष्टी झाल्यानंतर अचूक पत्ता जोडला जाईल.',
      whatsappLabel: 'व्हॉट्सअॅप चौकशी',
      whatsappNote: 'वेबसाइट प्रकाशित करण्यापूर्वी खरा क्रमांक जोडा.',
      footerLine: 'वैदिक अॅस्ट्रॉलॉजी बाय विवेक जोशी',
      footerDisclaimer: 'ज्योतिष सल्ला पारंपरिक दृष्टिकोन देतो. तो व्यावसायिक वैद्यकीय, कायदेशीर किंवा आर्थिक सल्ल्याचा पर्याय नाही.',
      services: [
        ['कुंडली / जन्मपत्रिका विश्लेषण', 'जन्मपत्रिकेचे पारंपरिक ज्योतिषीय अर्थ समजून घ्या.'],
        ['विवाह व कुंडली जुळवणी', 'विवाहासाठी पारंपरिक कुंडली सुसंगततेबद्दल सल्ला.'],
        ['करिअर व व्यवसाय मार्गदर्शन', 'वैदिक ज्योतिषाच्या दृष्टिकोनातून करिअर आणि व्यवसायविषयक प्रश्नांवर चर्चा.'],
        ['प्रेम व नातेसंबंध मार्गदर्शन', 'वैयक्तिक सल्ल्यात नातेसंबंधांशी संबंधित प्रश्नांवर चर्चा.'],
        ['विवाहविषयक भविष्यकथन', 'पारंपरिक ज्योतिष पद्धतींनुसार विवाहविषयक प्रश्नांवर चर्चा.'],
        ['अंकशास्त्र', 'अंकशास्त्रावर आधारित अर्थ आणि मार्गदर्शन.'],
        ['रत्न सल्ला', 'पारंपरिक रत्न शिफारसी आणि त्यांचे महत्त्व यावर चर्चा.'],
        ['वास्तु सल्ला', 'आपल्या जागेसाठी पारंपरिक वास्तु तत्त्वे समजून घ्या.'],
        ['दोष विश्लेषण', 'मंगळ दोष आणि कालसर्प दोष यांसारख्या दोषांच्या पारंपरिक विश्लेषणावर चर्चा.'],
        ['पूजा व उपाय', 'पारंपरिक पूजा पद्धती आणि सुचवलेल्या उपायांची माहिती.']
      ]
    }
  };

  get t() {
    return this.copy[this.language];
  }

  setLanguage(language: Language): void {
    this.language = language;
  }

  whatsappUrl(): string {
    const message = encodeURIComponent('Hello Vivek ji, I would like to enquire about a consultation.');
    return `https://wa.me/91XXXXXXXXXX?text=${message}`;
  }
}
