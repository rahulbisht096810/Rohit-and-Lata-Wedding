window.ENV = (() => {
    const SAT = { en: "Saturday, 20 February 2027", hi: "शनिवार, 20 फ़रवरी 2027" };
    const SUN = { en: "Sunday, 21 February 2027", hi: "रविवार, 21 फ़रवरी 2027" };
    const MOR = { en: "Morning", hi: "सुबह" }, AFT = { en: "Afternoon", hi: "दोपहर" }, EVE = { en: "Evening", hi: "शाम" };
    const BR = { venue: { en: "Bisht Residence", hi: "बिष्ट निवास" }, address: { en: "Rajpur Road, Dehradun, Uttarakhand", hi: "राजपुर रोड, देहरादून, उत्तराखंड" }, map: "Rajpur Road, Dehradun" };
    const LAWN = { venue: { en: "The Grand Lawn", hi: "द ग्रैंड लॉन" }, address: { en: "Mussoorie Road, Dehradun, Uttarakhand", hi: "मसूरी रोड, देहरादून, उत्तराखंड" }, map: "Mussoorie Road, Dehradun" };
    const HOTEL = { venue: { en: "Hotel Imperial", hi: "होटल इंपीरियल" }, address: BR.address, map: "Hotel Imperial Dehradun" };
    return {
        groom: { en: "Rohit", hi: "रोहित" },
        bride: { en: "Lata", hi: "लता" },
        family: { en: "Bisht", hi: "बिष्ट" },
        heart: { day: { en: "20", hi: "20" }, month: { en: "FEBRUARY 2027", hi: "फ़रवरी 2027" } },
        weddingDate: "2027-02-20T10:00:00+05:30",
        testSeconds: 100,
        whatsapp: "9411197602",
        driveLink: "https://drive.google.com/drive/folders/YOUR_FOLDER_ID?usp=sharing",
        music: "",
        kidsText: { en: "Mere mama ki shaadi mein zaroor zaroor aana!", hi: "मेरे मामा की शादी में ज़रूर ज़रूर आना!" },
        events: [
            {
                scene: "haldi", name: { en: "Haldi", hi: "हल्दी" }, date: SAT, time: MOR, ...BR, open: true,
                note: { en: "Wear yellow or something you can play in.", hi: "पीले रंग के या रंग खेलने लायक कपड़े पहनकर आइए।" }
            },
            {
                scene: "ganesh", name: { en: "Ganesh Pooja", hi: "गणेश पूजा" }, date: SAT, time: MOR, ...BR,
                note: { en: "Seeking Lord Ganesha's blessings before the celebrations begin.", hi: "उत्सव आरंभ होने से पहले भगवान गणेश का आशीर्वाद लेने हेतु।" }
            },
            {
                scene: "suwal", name: { en: "Suwal Puthayi", hi: "सुआल पथाई" }, date: SAT, time: AFT, ...BR,
                note: { en: "A traditional Garhwali ceremony.", hi: "एक पारंपरिक गढ़वाली रस्म।" }
            },
            {
                scene: "mehendi", name: { en: "Mehendi", hi: "मेहंदी" }, date: SAT, time: AFT, ...LAWN,
                note: { en: "Henna for the groom, with music and good company.", hi: "दूल्हे की मेहंदी, संगीत और अपनों का साथ।" }
            },
            {
                scene: "baraatGo", name: { en: "Baraat Departure", hi: "बारात प्रस्थान" }, date: SAT, time: EVE, ...BR,
                note: { en: "Traditional attire is requested.", hi: "कृपया पारंपरिक परिधान पहनें।" }
            },
            {
                scene: "baraatBack", name: { en: "Baraat Return", hi: "बारात वापसी" }, date: SUN, time: MOR, ...BR,
                note: { en: "Welcoming the bride home.", hi: "दुल्हन का घर में स्वागत।" }
            },
            {
                scene: "sangeet", name: { en: "Mahila Sangeet", hi: "महिला संगीत" }, date: SUN, time: AFT, ...LAWN,
                note: { en: "An afternoon of songs and dance with the ladies of the family.", hi: "परिवार की महिलाओं के साथ गीत और नृत्य की एक दोपहर।" }
            },
            {
                scene: "reception", name: { en: "Reception", hi: "रिसेप्शन" }, date: SUN, time: EVE, ...HOTEL,
                note: { en: "Cocktail attire.", hi: "कॉकटेल परिधान।" }
            }
        ]
    };
})();