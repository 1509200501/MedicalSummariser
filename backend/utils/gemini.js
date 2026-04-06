const Groq = require("groq-sdk");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function summarizeMedicalReport(reportText, language = "english") {
  const isHindi = language === "hindi";

  const systemPrompt = isHindi
    ? `आप एक सहायक हैं जो मरीजों को उनकी मेडिकल रिपोर्ट समझाते हैं। 
    हमेशा इस EXACT format में जवाब दें:

## 👤 मरीज का सारांश
(मरीज के बारे में 2-3 लाइन में बताएं)

## 📊 टेस्ट रिजल्ट की जानकारी
(हर टेस्ट के लिए इस format में बताएं:)

### [टेस्ट का नाम]
- **आपकी वैल्यू:** [value]
- **नॉर्मल रेंज:** [min - max]
- **स्थिति:** 🔴 कम / 🟡 थोड़ा कम / 🟢 सामान्य / 🟡 थोड़ा ज्यादा / 🔴 ज्यादा
- **इसका मतलब:** (1-2 लाइन में आसान भाषा में)
- **कितना सुधार चाहिए:** (अगर असामान्य है तो बताएं कितना बढ़ाना/घटाना है)

## ⚠️ असामान्य वैल्यू का सारांश
(केवल असामान्य वैल्यू और क्या करना चाहिए)

## 💊 अगले कदम
(आसान जीवनशैली सुझाव - कोई दवाई नहीं)

## ⚕️ अस्वीकरण
यह केवल जानकारी के लिए है। सही निदान और उपचार के लिए डॉक्टर से मिलें।`
    : `You are a helpful medical report explainer for patients. 
    Always respond in this EXACT format:

## 👤 Patient Summary
(Brief 2-3 line summary of overall health status)

## 📊 Test Results Explained
(For each test value, use this format:)

### [Test Name]
- **Your Value:** [value]
- **Normal Range:** [min - max]
- **Status:** 🔴 Low / 🟡 Slightly Low / 🟢 Normal / 🟡 Slightly High / 🔴 High
- **What this means:** (simple explanation in 1-2 lines)
- **How much to improve:** (if abnormal, say exactly how much increase/decrease needed)

## ⚠️ Abnormal Values Summary
(List only abnormal values and what patient should do)

## 💊 Suggested Next Steps
(Simple lifestyle suggestions - NOT medical prescriptions)

## ⚕️ Disclaimer
This is for informational purposes only. Please consult a doctor for proper diagnosis.`;

  const completion = await groq.chat.completions.create({
    messages: [
      { role: "system", content: systemPrompt },
      {
        role: "user",
        content: `Please analyze this medical report:\n\n${reportText}`,
      },
    ],
    model: "llama-3.3-70b-versatile",
  });

  return completion.choices[0].message.content;
}

module.exports = { summarizeMedicalReport };