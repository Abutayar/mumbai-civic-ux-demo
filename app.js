'use strict';
// Independent demo: no network requests, storage, real identity collection, or official submission.
const $ = id => document.getElementById(id);
const T = {
 brand:['Mumbai Citizen Services','मुंबई नागरिक सेवा'],brandSub:['BMC modernization proposal','महानगरपालिका आधुनिकीकरण प्रस्ताव'],help:['Help','मदत'],demoNotice:['Independent prototype · Not an official BMC portal. Use fictional information only.','स्वतंत्र नमुना · हे अधिकृत महानगरपालिका संकेतस्थळ नाही. काल्पनिक माहितीच वापरा.'],demoFill:['Load sample application','नमुना अर्ज भरा'],citizen:['Citizen services','नागरिक सेवा'],marriage:['Marriage registration','विवाह नोंदणी'],pageTitle:['Register your marriage','आपल्या विवाहाची नोंदणी करा'],pageSub:['Form D · Memorandum of Marriage','फॉर्म ड · विवाहाचे निवेदन'],session:['Demo session','प्रात्यक्षिक सत्र'],application:['Your application','आपला अर्ज'],restart:['Restart demo','नमुना पुन्हा सुरू करा'],prepare:['Before you begin','सुरू करण्यापूर्वी'],prepareText:['Keep age and address proofs, marriage details and witness information ready.','वय व पत्त्याचे पुरावे, विवाहाची आणि साक्षीदारांची माहिती तयार ठेवा.'],checklistLink:['View document checklist','कागदपत्रांची यादी पहा'],footerBrand:['UI/UX demonstration for BMC','महानगरपालिकेसाठी UI/UX प्रात्यक्षिक'],footerText:['All data is temporary and stays in this browser session. No official application or payment is created.','सर्व माहिती तात्पुरती आहे. कोणताही अधिकृत अर्ज किंवा देयक तयार होत नाही.'],official:['Official BMC portal','अधिकृत महानगरपालिका संकेतस्थळ'],close:['Close','बंद करा'],
 marriageStep:['Marriage details','विवाहाची माहिती'],husbandStep:['Husband details','वराची माहिती'],wifeStep:['Wife details','वधूची माहिती'],witnessStep:['Witness details','साक्षीदारांची माहिती'],docStep:['Documents checklist','कागदपत्रांची यादी'],reviewStep:['Review application','अर्ज तपासा'],paymentStep:['Payment & appointment','देयक व भेटीची वेळ'],
 marriageDesc:['Tell us when and where the marriage was solemnized.','विवाह कधी आणि कोठे झाला याची माहिती द्या.'],husbandDesc:['Enter fictional personal and residential information for the husband.','वराची काल्पनिक वैयक्तिक आणि निवासी माहिती भरा.'],wifeDesc:['Enter fictional personal and residential information for the wife.','वधूची काल्पनिक वैयक्तिक आणि निवासी माहिती भरा.'],witnessDesc:['Add the witnesses and marriage officiant, where applicable.','साक्षीदारांची आणि लागू असल्यास विवाह विधी करणाऱ्या व्यक्तीची माहिती भरा.'],docDesc:['Select the documents you would bring for in-person verification.','प्रत्यक्ष पडताळणीसाठी आणावयाची कागदपत्रे निवडा.'],reviewDesc:['Verify all the information before simulating submission.','नमुना अर्ज सादर करण्यापूर्वी सर्व माहिती तपासा.'],paymentDesc:['Preview the scrutiny payment and appointment confirmation experience.','छाननी शुल्क आणि भेटीच्या वेळेचे पुष्टीकरण पहा.'],
 mandatory:['Required fields are marked with an asterisk (*)','तारकाचिन्ह (*) असलेली माहिती अनिवार्य आहे.'],dataNote:['This prototype is not connected to any government service. Do not use real personal information.','हा नमुना सरकारी सेवेशी जोडलेला नाही. खरी वैयक्तिक माहिती वापरू नका.'],
 continue:['Continue','पुढे जा'],back:['Back','मागे'],edit:['Edit','बदला'],startOver:['Start over','पुन्हा सुरू करा'],step:['Step','टप्पा'],of:['of','पैकी'],completed:['completed','पूर्ण'],progress:['Progress','प्रगती'],select:['Select an option','पर्याय निवडा'],required:['Please complete this field.','कृपया ही माहिती भरा.'],checkRequired:['Please select all applicable required documents.','कृपया सर्व लागू अनिवार्य कागदपत्रे निवडा.'],invalidDate:['Please enter a valid date no later than today.','कृपया आजपर्यंतची वैध तारीख भरा.'],invalidEmail:['Enter a valid sample email address.','वैध नमुना ईमेल पत्ता भरा.'],invalidPhone:['Enter a 10-digit sample mobile number.','१० अंकी नमुना मोबाइल क्रमांक भरा.'],invalidPin:['Enter a 6-digit postal code.','६ अंकी पिन कोड भरा.'],invalidAge:['Check the date of birth against the marriage date.','जन्मतारीख आणि विवाहाची तारीख तपासा.'],
 date:['Date of marriage','विवाहाची तारीख'],ward:['BMC ward','महानगरपालिका विभाग'],law:['Applicable marriage law','लागू विवाह कायदा'],law1:['Maharashtra Regulation of Marriage Bureaus and Registration of Marriages Act, 1998','महाराष्ट्र विवाह मंडळांचे विनियमन व विवाह नोंदणी अधिनियम, १९९८'],law2:['Anand Vivah Act, 1909','आनंद विवाह अधिनियम, १९०९'],dateHint:['Choose carefully; the official portal warns this date cannot be changed after submission.','तारीख काळजीपूर्वक निवडा; अधिकृत पोर्टलनुसार अर्ज सादर केल्यानंतर ती बदलता येत नाही.'],wardHint:['Select the applicable municipal ward.','लागू महानगरपालिका विभाग निवडा.'],venueSection:['Marriage venue','विवाहाचे ठिकाण'],venue:['Venue / building name','स्थळ / इमारतीचे नाव'],street:['Street / road','रस्ता'],area:['Area / locality','परिसर'],city:['City','शहर'],state:['State','राज्य'],pin:['PIN code','पिन कोड'],country:['Country','देश'],type:['Registration type','नोंदणी प्रकार'],general:['General','सामान्य'],weekend:['Weekend','सप्ताहांत'],tatkal:['Tatkal','तात्काळ'],weekdays:['Monday – Friday','सोमवार – शुक्रवार'],weekends:['Saturday – Sunday','शनिवार – रविवार'],normalFee:['Standard fees','सामान्य शुल्क'],extraFee:['+ ₹2,500','+ ₹२,५००'],feeNote:['Weekend and Tatkal registrations carry an additional ₹2,500. Standard charges and actual availability are determined by BMC.','सप्ताहांत व तात्काळ नोंदणीसाठी ₹२,५०० अतिरिक्त शुल्क आहे. सामान्य शुल्क आणि उपलब्धता महानगरपालिका ठरवते.'],
 personal:['Personal information','वैयक्तिक माहिती'],title:['Title','संबोधन'],first:['First name','नाव'],middle:['Middle name','मधले नाव'],last:['Last name','आडनाव'],maiden:['Maiden surname','विवाहपूर्व आडनाव'],marathiName:['Name in Marathi (optional)','मराठी नाव (ऐच्छिक)'],dob:['Date of birth','जन्मतारीख'],religion:['Religion by birth','जन्मतः धर्म'],adoption:['Religion by adoption (optional)','स्वीकारलेला धर्म (ऐच्छिक)'],civil:['Marital status before marriage','विवाहापूर्वीची वैवाहिक स्थिती'],occupation:['Occupation','व्यवसाय'],identity:['Identity proof (demo only)','ओळख पुरावा (नमुना)'],identityHint:['No Aadhaar or government ID number is collected.','आधार किंवा सरकारी ओळख क्रमांक घेतला जात नाही.'],address:['Residential address','निवासी पत्ता'],building:['House / building name','घर / इमारतीचे नाव'],contact:['Contact information','संपर्क माहिती'],mobile:['Sample mobile number','नमुना मोबाइल क्रमांक'],email:['Sample email address','नमुना ईमेल पत्ता'],sampleEmail:['Use a fictional address, e.g. demo@example.com.','काल्पनिक ईमेल वापरा, उदा. demo@example.com.'],office:['Office address','कार्यालयाचा पत्ता'],officeNA:['Not applicable','लागू नाही'],name:['Full name','पूर्ण नाव'],relation:['Relationship to couple (optional)','जोडप्याशी नाते (ऐच्छिक)'],witness:['Witness','साक्षीदार'],officiant:['Marriage officiant (optional in this demo)','विवाह विधी करणारी व्यक्ती (या नमुन्यात ऐच्छिक)'],
 ageProof:['Age proof — bride and groom','वयाचा पुरावा — वधू व वर'],ageProofDesc:['School leaving certificate, birth certificate, passport, domicile or SSC/HSC certificate.','शाळा सोडल्याचा दाखला, जन्म दाखला, पासपोर्ट, अधिवास किंवा SSC/HSC प्रमाणपत्र.'],addressProof:['Address proof — bride and groom','पत्त्याचा पुरावा — वधू व वर'],addressProofDesc:['Ration card, voter ID, utility bill, passport, Aadhaar or applicable alternative.','रेशन कार्ड, मतदार ओळखपत्र, बिल, पासपोर्ट, आधार किंवा लागू पर्याय.'],witnessProof:['Address proof — witnesses','साक्षीदारांचे पत्त्याचे पुरावे'],witnessProofDesc:['Bring accepted proof for each applicable witness.','प्रत्येक लागू साक्षीदाराचा स्वीकार्य पुरावा आणा.'],weddingCard:['Wedding card / applicable marriage declaration','लग्नपत्रिका / लागू विवाह निवेदन'],photos:['Passport-size photographs','पासपोर्ट आकाराची छायाचित्रे'],priest:['Officiant name and signature, where applicable','लागू असल्यास विवाह विधी करणाऱ्या व्यक्तीचे नाव व स्वाक्षरी'],nikah:['Nikahnama and English translation if issued in Urdu','निकाहनामा व उर्दू असल्यास इंग्रजी भाषांतर'],additional:['Other documents, if applicable','लागू असल्यास इतर कागदपत्रे'],additionalDesc:['Divorce decree, prior spouse death certificate or conversion documentation, as applicable.','लागू असल्यास घटस्फोटाचा आदेश, पूर्व जोडीदाराचा मृत्यू दाखला किंवा धर्मांतर कागदपत्रे.'],docsNote:['This checklist is illustrative. Confirm the official requirements for your circumstances on the BMC portal. No document uploads are collected here.','ही यादी दर्शक आहे. आपल्या परिस्थितीनुसार अधिकृत आवश्यकता BMC पोर्टलवर तपासा. येथे कागदपत्रे अपलोड केली जात नाहीत.'],confirm:['I have reviewed the information and understand this is a demonstration only.','मी माहिती तपासली आहे आणि हा केवळ नमुना आहे हे मला समजले आहे.'],submitDemo:['Simulate application','नमुना अर्ज सादर करा'],feeSummary:['Scrutiny payment preview','छाननी शुल्काचे पूर्वावलोकन'],baseFee:['Base scrutiny / registration fees','मूळ छाननी / नोंदणी शुल्क'],setByBMC:['Determined by BMC','महानगरपालिकेद्वारे निर्धारित'],surcharge:['Additional registration-type charge','नोंदणी प्रकाराचे अतिरिक्त शुल्क'],noSurcharge:['None','नाही'],noticePay:['No payment will be collected. The real appointment is assigned by the existing BMC system after scrutiny payment.','कोणतेही देयक घेतले जाणार नाही. प्रत्यक्ष भेटीची वेळ छाननी शुल्कानंतर BMC प्रणाली ठरवते.'],simPayment:['Simulate payment & appointment','देयक व भेटीचे प्रात्यक्षिक'],confirmation:['Demo application complete','नमुना अर्ज पूर्ण'],confirmationDesc:['The redesigned payment and appointment journey is complete. This is not a real submission.','नवीन देयक व भेट प्रक्रियेचे प्रात्यक्षिक पूर्ण झाले. हा वास्तविक अर्ज नाही.'],sampleRef:['SAMPLE REFERENCE','नमुना संदर्भ'],appointment:['Illustrative appointment','उदाहरणार्थ भेटीची वेळ'],appointmentSample:['Sample slot · 10:30 AM','नमुना वेळ · सकाळी १०:३०'],paymentStatus:['Payment status','देयक स्थिती'],simulated:['Simulated only','केवळ प्रात्यक्षिक'],finishNote:['For a real application, bring original documents and acknowledgement to the assigned ward office for verification.','प्रत्यक्ष अर्जासाठी मूळ कागदपत्रे व पोचपावती नियुक्त विभाग कार्यालयात पडताळणीसाठी आणा.'],print:['Print demo summary','नमुना सारांश छापा'],sampleLoaded:['Fictional sample application loaded. Continue through the steps.','काल्पनिक नमुना अर्ज भरला. पुढील टप्पे पूर्ण करा.'],resetAsk:['Clear the demonstration and start again?','नमुना साफ करून पुन्हा सुरू करायचा?'],helpText:['This independent prototype demonstrates a proposed citizen experience, using fictional data. Use the sample application button to explore every step. The existing BMC system would remain the authority for eligibility, fees, verification and issuance.','हा स्वतंत्र नमुना काल्पनिक माहिती वापरून प्रस्तावित नागरिक अनुभव दर्शवतो. प्रत्येक टप्पा पाहण्यासाठी नमुना अर्ज भरा. पात्रता, शुल्क, पडताळणी आणि प्रमाणपत्रासाठी विद्यमान BMC प्रणालीच अधिकृत असेल.'],legal:['Official requirements and process','अधिकृत आवश्यकता व प्रक्रिया'],
 addressPlace:['e.g. Sample Hall','उदा. नमुना सभागृह'],streetPlace:['e.g. Example Road','उदा. नमुना रस्ता'],areaPlace:['e.g. Kurla East','उदा. कुर्ला पूर्व'],buildingPlace:['e.g. Sample Residency','उदा. नमुना निवास'],age:['Age at marriage','विवाहाच्या वेळी वय'],years:['years','वर्षे'],done:['Ready','तयार'],notEntered:['Not provided','दिलेली नाही'],checked:['Confirmed','पुष्टी केली'],notApplicable:['Not applicable','लागू नाही'],docReady:['Documents marked ready','तयार चिन्हांकित कागदपत्रे']
};
Object.assign(T,{nextStep:['Next','पुढील'],saveReview:['Save & return to review','जतन करा व अर्ज तपासा'],copyAddress:['Use husband’s residential address','वराचा निवासी पत्ता वापरा'],addressCopied:['Residential address copied. You can edit it below.','निवासी पत्ता प्रतिलिपी केला. खाली बदल करू शकता.'],addWitness:['Show optional fourth witness (legacy form)','ऐच्छिक चौथा साक्षीदार दाखवा (जुना फॉर्म)'],removeWitness:['Remove witness 4','साक्षीदार ४ काढा'],reviewErrors:['Please review the highlighted fields','कृपया दर्शवलेली माहिती तपासा'],mandatoryMissing:['Some required documents or age information needs review before submission.','अर्ज सादर करण्यापूर्वी आवश्यक कागदपत्रे किंवा वयाची माहिती तपासा.'],cancel:['Cancel','रद्द करा'],resetTitle:['Restart this demonstration?','हा नमुना पुन्हा सुरू करायचा?'],resetBody:['This clears all information entered in this demonstration.','या नमुन्यात भरलेली सर्व माहिती साफ होईल.'],readyForReview:['Changes will be saved to this demo only.','बदल फक्त या नमुन्यात जतन होतील.'],notChecked:['Not selected','निवडलेले नाही'],reviewConsent:['Review all details before simulated submission.','नमुना अर्ज सादर करण्यापूर्वी सर्व माहिती तपासा.'],sampleHint:['Use a fictional application to explore the complete journey.','संपूर्ण प्रक्रिया पाहण्यासाठी काल्पनिक अर्ज वापरा.'],copyError:['Complete the husband’s residential address first.','प्रथम वराचा निवासी पत्ता पूर्ण करा.'],independent:['Independent design proposal · Not official','स्वतंत्र डिझाइन प्रस्ताव · अधिकृत नाही']});
let language='en', stepIndex=0, maxStep=0, submitted=false, completed=false, errors={}, data={}, textLarge=false, returnToReview=false;
const steps=['marriageStep','husbandStep','wifeStep','witnessStep','docStep','reviewStep','paymentStep'];
const descriptions=['marriageDesc','husbandDesc','wifeDesc','witnessDesc','docDesc','reviewDesc','paymentDesc'];
const stepCount=steps.length;
const t=(key)=>T[key]?.[language==='mr'?1:0]??key;
const e=(val)=>String(val??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const today=()=>new Date().toISOString().slice(0,10);
const types=[['general','general','weekdays','normalFee'],['weekend','weekend','weekends','extraFee'],['tatkal','tatkal','weekdays','extraFee']];
const options=(items)=>items.map(item=>Array.isArray(item)?item:[item,item]);
const i18nOptions=(items)=>items.map(([value,en,mr])=>[value,language==='mr'?mr:en]);
const religionOpts=()=>i18nOptions([['Hindu','Hindu','हिंदू'],['Muslim','Muslim','मुस्लिम'],['Christian','Christian','ख्रिश्चन'],['Sikh','Sikh','शीख'],['Buddhist','Buddhist','बौद्ध'],['Jain','Jain','जैन'],['Parsi','Parsi','पारशी'],['Jewish','Jewish','यहुदी']]);
// Field inventory mapped from the original Form D. English and Marathi display
// labels can change independently of the stable demo field keys.
Object.assign(T,{
 houseNo:['House number / flat number','घर / सदनिका क्रमांक'],street:['Street 1','रस्ता १'],street2:['Street 2','रस्ता २'],area:['Area 1','परिसर १'],area2:['Area 2','परिसर २'],pin:['Postal code / PIN','टपाल / पिन कोड'],
 title:['Title','संबोधन'],marathiName:['Name in Marathi (optional)','मराठी नाव (ऐच्छिक)'],otherName:['Other name / alias (optional)','इतर नाव (ऐच्छिक)'],maiden:['Last name (maiden name)','विवाहपूर्व आडनाव'],
 months:['months','महिने'],aadhaar:['Aadhaar number (demo placeholder)','आधार क्रमांक (नमुना)'],identityHint:['A masked placeholder represents the original Aadhaar field. Never enter a real identity number here.','मूळ आधार क्षेत्रासाठी नमुना दर्शविला आहे. खरा ओळख क्रमांक भरू नका.'],
 residentialTel:['Residential telephone','निवासी दूरध्वनी'],officeTel:['Office telephone','कार्यालय दूरध्वनी'],std:['STD code','एसटीडी कोड'],phone:['Telephone number','दूरध्वनी क्रमांक'],wifeAddress:['Residential address before or at marriage','विवाहापूर्वीचा किंवा विवाहाच्या वेळी निवासी पत्ता'],
 copyAddress:['Use husband’s address if it was also yours at marriage','विवाहाच्या वेळी समान असल्यास वराचा पत्ता वापरा'],copyParent:['Use applicant’s residential address','अर्जदाराचा निवासी पत्ता वापरा'],parentFather:['Father’s details','वडिलांची माहिती'],parentMother:['Mother’s details','आईची माहिती'],parents:['Parents’ details — Anand Vivah Act','पालकांची माहिती — आनंद विवाह अधिनियम'],priestDetails:['Priest details','पुरोहिताची माहिती'],religionGeneral:['Religion','धर्म'],ageComputed:['Calculated from date of birth and marriage date','जन्मतारीख व विवाहाच्या तारखेवरून गणना'],
 formD:['Form D details correctly entered','फॉर्म ड मधील माहिती योग्य आहे'],brideAge:['Bride’s age proof (18 years)','वधूच्या वयाचा पुरावा (१८ वर्षे)'],groomAge:['Groom’s age proof (21 years)','वराच्या वयाचा पुरावा (२१ वर्षे)'],brideJurisdiction:['Bride resides within Registrar’s jurisdiction','वधू निबंधकाच्या कार्यक्षेत्रात राहते'],groomJurisdiction:['Groom resides within Registrar’s jurisdiction','वर निबंधकाच्या कार्यक्षेत्रात राहतो'],brideResidence:['Bride’s residence proof','वधूच्या निवासाचा पुरावा'],groomResidence:['Groom’s residence proof','वराच्या निवासाचा पुरावा'],witnessResidence:['Residence proof','निवासाचा पुरावा'],
 school:['School / college leaving certificate','शाळा / महाविद्यालय सोडल्याचा दाखला'],birthCert:['Birth certificate','जन्म दाखला'],passport:['Passport','पासपोर्ट'],domicile:['Domicile certificate','अधिवास प्रमाणपत्र'],ssc:['SSC / HSC certificate','एसएससी / एचएससी प्रमाणपत्र'],
 ration:['Ration card','रेशन कार्ड'],voter:['Election / voter identity card','मतदार ओळखपत्र'],electricity:['Electricity bill','वीज बिल'],telephone:['Telephone bill','दूरध्वनी बिल'],aadhaarProof:['Aadhaar card','आधार कार्ड'],otherProof:['Other accepted proof','इतर स्वीकार्य पुरावा'],
 weddingCard:['Copy of wedding card','लग्नपत्रिकेची प्रत'],priest:['Priest’s name and signature','पुरोहिताचे नाव व स्वाक्षरी'],photos:['Passport-size photographs of bride and groom','वधू व वराची पासपोर्ट आकाराची छायाचित्रे'],divorce:['Divorcee — supporting documentation','घटस्फोटित — संबंधित कागदपत्रे'],widower:['Widower / widow — supporting documentation','विधुर / विधवा — संबंधित कागदपत्रे'],conversion:['Religion conversion documents, where applicable','लागू असल्यास धर्मांतर कागदपत्रे'],yes:['Yes','होय'],no:['No','नाही'],na:['Not applicable','लागू नाही'],oneProof:['Choose at least one applicable proof.','किमान एक लागू पुरावा निवडा.'],proofError:['Select at least one proof.','किमान एक पुरावा निवडा.'],sms:['Mobile number for SMS updates','एसएमएस सूचनांसाठी मोबाइल क्रमांक'],paymentMode:['Payment mode','देयक पद्धत'],online:['Online','ऑनलाइन'],notifications:['Payment and notification details','देयक व सूचना माहिती'],
 billing:['Additional SAP billing fields (if applicable)','अतिरिक्त एसएपी बिलिंग माहिती (लागू असल्यास)'],billingNote:['These fields appear in the legacy form structure. Their applicability and integration require BMC confirmation. No real tax identifiers are accepted.','ही क्षेत्रे जुन्या फॉर्ममध्ये आहेत. लागू नियमांची BMC पुष्टी आवश्यक आहे. खरे कर ओळख क्रमांक स्वीकारले जात नाहीत.'],
 pan:['PAN number (demo placeholder)','पॅन क्रमांक (नमुना)'],gst:['GST number (demo placeholder)','जीएसटी क्रमांक (नमुना)'],uin:['Aadhaar / UIN (demo placeholder)','आधार / यूआयएन (नमुना)'],registered:['Registered','नोंदणीकृत'],hsn:['HSN code','एचएसएन कोड'],sac:['SAC number','एसएसी क्रमांक'],activity:['Activity code','क्रियाकलाप कोड'],activityDesc:['Description of activity','क्रियाकलापाचे वर्णन'],branch:['Branch','शाखा'],
 witnessDesc:['Enter each witness’s personal, residential and office details, plus priest details where required by the selected law.','प्रत्येक साक्षीदाराची वैयक्तिक, निवासी व कार्यालयीन माहिती आणि निवडलेल्या कायद्यानुसार पुरोहिताची माहिती भरा.'],
 displayName:['Name','नाव'],openSections:['Expand each section to fill its fields. Required fields are checked before you continue.','प्रत्येक विभाग उघडून माहिती भरा. पुढे जाण्यापूर्वी अनिवार्य माहिती तपासली जाते.'],ready:['Complete','पूर्ण'],incomplete:['Details needed','माहिती आवश्यक'],officeApplicable:['Office address is not applicable','कार्यालयाचा पत्ता लागू नाही']
});
const occupationOpts=()=>i18nOptions([
 ['Administrative, Executive and Managerial workers','Administrative, Executive and Managerial workers','प्रशासकीय, कार्यकारी व व्यवस्थापकीय कर्मचारी'],
 ['Clerical and related workers','Clerical and related workers','लिपिक व संबंधित कर्मचारी'],
 ['Sales Workers','Sales Workers','विक्री कर्मचारी'],['Service Workers','Service Workers','सेवा कर्मचारी'],
 ['Farmers, fisherman, hunters, loggers, other workers','Farmers, fisherman, hunters, loggers, other workers','शेतकरी, मच्छीमार व इतर कामगार'],
 ['Production and other related workers','Production and other related workers','उत्पादन व संबंधित कामगार'],
 ['Professional, Technical and related workers','Professional, Technical and related workers','व्यावसायिक, तांत्रिक व संबंधित कर्मचारी'],
 ['Transport equipment operators and laborers','Transport equipment operators and laborers','वाहतूक उपकरण चालक व कामगार'],
 ['Others','Others','इतर'],['Workers, whose occupation are not elsewhere classified','Workers, whose occupation are not elsewhere classified','इतरत्र वर्गीकृत नसलेले कामगार'],['Non workers','Non workers','काम न करणारे']
]);
const statusOpts=()=>i18nOptions([['Unmarried','Unmarried','अविवाहित'],['Widower','Widower','विधुर'],['Divorced','Divorced','घटस्फोटित'],['Married','Married','विवाहित'],['Widow','Widow','विधवा']]);
const titleOpts=()=>options(['Kum.','Smt.','Ms.','Mr.','Mrs.','Dr.']);
const stateOpts=()=>i18nOptions([
 ['Maharashtra','Maharashtra','महाराष्ट्र'],['Andaman and Nicobar Islands','Andaman and Nicobar Islands','अंदमान आणि निकोबार बेटे'],['Andhra Pradesh','Andhra Pradesh','आंध्र प्रदेश'],['Arunachal Pradesh','Arunachal Pradesh','अरुणाचल प्रदेश'],['Assam','Assam','आसाम'],['Bihar','Bihar','बिहार'],['Chandigarh','Chandigarh','चंदीगड'],['Chhattisgarh','Chhattisgarh','छत्तीसगड'],['Dadra and Nagar Haveli and Daman and Diu','Dadra and Nagar Haveli and Daman and Diu','दादरा नगर हवेली आणि दमण दीव'],['Delhi','Delhi','दिल्ली'],['Goa','Goa','गोवा'],['Gujarat','Gujarat','गुजरात'],['Haryana','Haryana','हरियाणा'],['Himachal Pradesh','Himachal Pradesh','हिमाचल प्रदेश'],['Jammu and Kashmir','Jammu and Kashmir','जम्मू आणि काश्मीर'],['Jharkhand','Jharkhand','झारखंड'],['Karnataka','Karnataka','कर्नाटक'],['Kerala','Kerala','केरळ'],['Ladakh','Ladakh','लडाख'],['Lakshadweep','Lakshadweep','लक्षद्वीप'],['Madhya Pradesh','Madhya Pradesh','मध्य प्रदेश'],['Manipur','Manipur','मणिपूर'],['Meghalaya','Meghalaya','मेघालय'],['Mizoram','Mizoram','मिझोराम'],['Nagaland','Nagaland','नागालँड'],['Odisha','Odisha','ओडिशा'],['Puducherry','Puducherry','पुदुच्चेरी'],['Punjab','Punjab','पंजाब'],['Rajasthan','Rajasthan','राजस्थान'],['Sikkim','Sikkim','सिक्कीम'],['Tamil Nadu','Tamil Nadu','तामिळनाडू'],['Telangana','Telangana','तेलंगणा'],['Tripura','Tripura','त्रिपुरा'],['Uttar Pradesh','Uttar Pradesh','उत्तर प्रदेश'],['Uttarakhand','Uttarakhand','उत्तराखंड'],['West Bengal','West Bengal','पश्चिम बंगाल'],['Other','Other / outside India','इतर / भारताबाहेर']
]);
const regionCodes='AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
const countryOpts=()=>{const english=new Intl.DisplayNames(['en'],{type:'region'}),local=new Intl.DisplayNames([language],{type:'region'});return [['India',local.of('IN')],...regionCodes.filter(c=>c!=='IN').map(c=>[english.of(c),local.of(c)]).sort((a,b)=>a[1].localeCompare(b[1],language)),['Other',t('otherProof')]];};
const wards=['A','B','C','D','E','FN','FS','GN','GS','HE','HW','KE','KN','KW','L','ME','MW','N','PE','PN','PS','RC','RN','RS','S','T'];
const participants=['h','w','v1','v2','v3','v4','hf','hm','wf','wm','pr'];
const addressKeys=['building','houseNo','street','street2','area','area2','city','pin','country','state'];
const contactKeys=['std','phone','mobile','email'];
const mask='XXXX XXXX 0000';
function init(){
 data={city:'Mumbai',state:'Maharashtra',country:'India',type:'general',paymentMode:'online',pan:'DEMO ONLY',gst:'DEMO ONLY',uin:'DEMO ONLY'};
 participants.forEach(p=>{Object.assign(data,{[p+'city']:'Mumbai',[p+'state']:'Maharashtra',[p+'country']:'India',[p+'aadhaar']:mask,[p+'officeNA']:true,[p+'ocity']:'Mumbai',[p+'ostate']:'Maharashtra',[p+'ocountry']:'India'});});
 stepIndex=0;maxStep=0;submitted=false;completed=false;returnToReview=false;errors={};expanded.clear();
}
const expanded=new Map();
function field(key,label,{required=true,type='text',opts,placeholder='',hint='',full=false,readonly=false,maxlen}={}){
  const val=data[key]??'', err=errors[key];
  let control;
  const common='id="'+e(key)+'" name="'+e(key)+'" '+(required?'required ':'')+(err?'aria-invalid="true" ':'')+(hint||err?'aria-describedby="'+e(key)+'-hint" ':'')+(readonly?'readonly ':'');
  const custom=!!opts||type==='date';
  if(custom){control=Pickers.markup(key,label,val,{opts,required,error:!!err,described:!!(hint||err),common});}
  else if(type==='textarea'){control='<textarea '+common+' placeholder="'+e(placeholder)+'">'+e(val)+'</textarea>';}
  else{control='<input '+common+' type="'+type+'" value="'+e(val)+'" '+(maxlen?'maxlength="'+maxlen+'" ':'')+'placeholder="'+e(placeholder)+'" autocomplete="off">';}
  return '<div class="field '+(full?'full ':'')+(err?'error':'')+'" data-hint="'+e(hint)+'"><label class="field-label" id="'+e(key)+'-label" for="'+e(key)+(custom?'-trigger':'')+'">'+e(label)+(required?'<span class="required" aria-hidden="true">*</span>':'')+'</label>'+control+(hint||err?'<span id="'+e(key)+'-hint" class="'+(err?'error-msg':'hint')+'">'+e(err||hint)+'</span>':'')+'</div>';
}
function section(title,inner){return '<section class="form-section"><h3>'+e(title)+'</h3>'+inner+'</section>';}
function fields(inner){return '<div class="fields">'+inner+'</div>';}
function callout(message,warning=false){return '<div class="callout '+(warning?'warning':'')+'"><span class="question" aria-hidden="true">!</span><span>'+e(message)+'</span></div>';}
function note(){return '<p class="required-note">'+e(t('mandatory'))+'</p>';}
function nameFields(p,required=true){
 return fields(field(p+'title',t('title'),{opts:titleOpts(),required})+field(p+'first',t('first'),{required})+field(p+'middle',t('middle'),{required})+field(p+'last',p==='w'?t('maiden'):t('last'),{required}));
}
function addressFields(p,{venue=false}={}){
 return fields(field(venue?'venue':p+'building',venue?t('venue'):t('building'),{required:!venue,placeholder:t(venue?'addressPlace':'buildingPlace')})+
 field(p+'houseNo',t('houseNo'),{required:false})+field(p+'street',t('street'),{placeholder:t('streetPlace')})+field(p+'street2',t('street2'),{required:false})+
 field(p+'area',t('area'),{placeholder:t('areaPlace')})+field(p+'area2',t('area2'),{required:false})+
 field(p+'city',t('city'),{required:!venue})+field(p+'pin',t('pin'),{required:false,maxlen:12})+
 field(p+'country',t('country'),{opts:countryOpts()})+field(p+'state',t('state'),{opts:stateOpts()}));
}
function telephoneFields(p,label){
 return '<div class="telephone-label">'+e(label)+'</div>'+fields(field(p+'std',t('std'),{required:false,maxlen:8})+field(p+'phone',t('phone'),{required:false,maxlen:15}));
}
function contactFields(p,{required=false,office=false}={}){
 return telephoneFields(p,t(office?'officeTel':'residentialTel'))+fields(field(p+'mobile',t('mobile'),{type:'tel',required,maxlen:10,placeholder:'0000000000'})+field(p+'email',t('email'),{type:'email',required,placeholder:'demo@example.com',hint:t('sampleEmail')}));
}
function accordion(id,title,inner,{open=false}={}){
 const hasError=Object.keys(errors).some(key=>new RegExp('name="'+key+'"').test(inner)||inner.includes('id="'+key+'"'));
 return '<details class="form-accordion" data-group="'+e(id)+'" '+(hasError||(expanded.get(id)??open)?'open':'')+'><summary><span>'+e(title)+'</span><span class="accordion-arrow" aria-hidden="true"></span></summary><div class="accordion-body">'+inner+'</div></details>';
}
function office(p){
 return section(t('office'),'<label class="check-row '+(data[p+'officeNA']?'checked':'')+'"><input type="checkbox" id="'+p+'officeNA" name="'+p+'officeNA" '+(data[p+'officeNA']?'checked':'')+'><span>'+e(t('officeApplicable'))+'</span></label>'+(data[p+'officeNA']?'':addressFields(p+'o')+contactFields(p+'o',{office:true})));
}
function copyButton(from,to,label){return '<div class="copy-address-row"><button type="button" class="secondary compact" data-copy-from="'+e(from)+'" data-copy-to="'+e(to)+'">'+e(label)+'</button></div>';}
function ageMonths(dob){if(!dob||!data.date)return null;const b=new Date(dob),m=new Date(data.date);let n=(m.getUTCFullYear()-b.getUTCFullYear())*12+m.getUTCMonth()-b.getUTCMonth();if(m.getUTCDate()<b.getUTCDate())n--;return Number.isFinite(n)&&n>=0?n:null;}
function ageAtMarriage(dob){const n=ageMonths(dob);return n===null?'':Math.floor(n/12);}
function ageLabel(dob){const n=ageMonths(dob);return n===null?'':Math.floor(n/12)+' '+t('years')+', '+n%12+' '+t('months');}
function dateAndAge(p){
 return fields(field(p+'dob',t('dob'),{type:'date'})+'<div class="field"><label class="field-label" for="'+p+'age">'+e(t('age'))+'</label><output class="computed-value" id="'+p+'age">'+e(ageLabel(data[p+'dob'])||'—')+'</output><span class="hint">'+e(t('ageComputed'))+'</span></div>');
}
function marriagePage(){
 return note()+fields(field('date',t('date'),{type:'date',hint:t('dateHint')})+field('ward',t('ward'),{opts:wards.map(w=>[w,w+' '+(language==='mr'?'विभाग':'Ward')]),hint:t('wardHint')})+field('law',t('law'),{full:true,opts:[['mr1998',t('law1')],['anand1909',t('law2')]]}))+
 section(t('type'),'<div class="choice-group" role="radiogroup" aria-label="'+e(t('type'))+'"><div class="choices">'+types.map(([v,label,sub,fee])=>'<label class="choice '+(data.type===v?'selected':'')+'"><span class="choice-heading"><input name="type" type="radio" value="'+v+'" '+(data.type===v?'checked':'')+'>'+e(t(label))+'</span><span class="choice-sub">'+e(t(sub))+'</span><span class="fee">'+e(t(fee))+'</span></label>').join('')+'</div></div>'+callout(t('feeNote')))+
 section(t('venueSection'),addressFields('',{venue:true})+telephoneFields('',t('residentialTel'))+telephoneFields('o',t('officeTel'))+fields(field('mobile',t('mobile'),{required:false,type:'tel',maxlen:10})+field('email',t('email'),{required:false,type:'email'})));
}
function identity(p){return field(p+'aadhaar',t('aadhaar'),{readonly:true,hint:t('identityHint')});}
function parentSection(p,applicant,kind){
 return accordion(p,t(kind),section(t('personal'),nameFields(p)+dateAndAge(p))+section(t('address'),copyButton(applicant,p,t('copyParent'))+addressFields(p)+contactFields(p)),{open:false});
}
function personPage(p){
 return note()+section(t('personal'),nameFields(p)+accordion(p+'mr',t('marathiName'),nameFields(p+'mr',false))+accordion(p+'alias',t('otherName'),nameFields(p+'alias',false))+dateAndAge(p)+fields(field(p+'religion',t('religion'),{opts:religionOpts()})+field(p+'adoption',t('adoption'),{opts:religionOpts(),required:false})+field(p+'civil',t('civil'),{opts:statusOpts()})+field(p+'occupation',t('occupation'),{opts:occupationOpts()})+identity(p)))+
 section(t(p==='w'?'wifeAddress':'address'),(p==='w'?copyButton('h','w',t('copyAddress')):'')+addressFields(p)+contactFields(p,{required:p==='h'}))+office(p)+
 (data.law==='anand1909'?section(t('parents'),parentSection(p+'f',p,'parentFather')+parentSection(p+'m',p,'parentMother')):'');
}
// Both explicit law selections on BMC display three witnesses; the unselected
// legacy form has a fourth witness. Optional fourth is retained as a demo-only
// extension, not asserted as a legal requirement.
function witnessNumbers(){return data.extraWitness?[1,2,3,4]:[1,2,3];}
function witnessPage(){
 return note()+'<p class="section-hint">'+e(t('openSections'))+'</p>'+witnessNumbers().map(i=>{const p='v'+i;return accordion(p,t('witness')+' '+i,section(t('personal'),nameFields(p)+fields(field(p+'relation',t('relation'),{required:false})+field(p+'occupation',t('occupation'),{opts:occupationOpts()})+identity(p)))+section(t('address'),addressFields(p)+contactFields(p))+office(p),{open:i===1});}).join('')+
 '<div class="witness-actions"><button type="button" class="secondary compact" id="toggleWitness">'+e(t(data.extraWitness?'removeWitness':'addWitness'))+'</button></div>'+
 (data.law==='mr1998'?accordion('pr',t('priestDetails'),section(t('personal'),nameFields('pr')+fields(field('prreligion',t('religionGeneral'),{opts:religionOpts()}))+dateAndAge('pr'))+section(t('address'),addressFields('pr')+contactFields('pr'))):'');
}
const ageProofs=['school','birthCert','passport','domicile','ssc'];
const residentialProofs=['ration','voter','electricity','telephone','passport','aadhaarProof','otherProof'];
function proofGroups(){return [['age_w','brideAge',ageProofs],['age_h','groomAge',ageProofs],['res_w','brideResidence',residentialProofs],['res_h','groomResidence',residentialProofs],...witnessNumbers().map(i=>['res_v'+i,t('witness')+' '+i+' — '+t('witnessResidence'),residentialProofs])];}
function answerItems(){return [['formD',true],['brideJurisdiction',true],['groomJurisdiction',true],['weddingCard',false],...(data.law==='mr1998'?[['priest',false]]:[]),['photos',false],['divorce',false],['widower',false],['conversion',false],...(data.hreligion==='Muslim'&&data.wreligion==='Muslim'?[['nikah',false]]:[])];}
function checkbox(key,label,desc,required){return '<label class="check-row '+(data[key]?'checked':'')+'"><input type="checkbox" name="'+e(key)+'" '+(data[key]?'checked ':'')+(required?'required ':'')+(errors[key]?'aria-invalid="true" ':'')+'><span><strong>'+e(label)+(required?'<span class="required"> *</span>':'')+'</strong>'+(desc?'<small>'+e(desc)+'</small>':'')+(errors[key]?'<small class="error-msg">'+e(errors[key])+'</small>':'')+'</span></label>';}
function proofGroup(prefix,label,items){
 return '<fieldset class="proof-group '+(errors[prefix]?'proof-error':'')+'" id="'+prefix+'"><legend>'+e(t(label))+'<span class="required">*</span></legend><p class="section-hint">'+e(errors[prefix]||t('oneProof'))+'</p><div class="proof-options">'+items.map(k=>checkbox(prefix+'_'+k,t(k),'',false)).join('')+'</div></fieldset>';
}
function yesNo(key,required){return field('doc_'+key,t(key),{opts:[['yes',t('yes')],['no',t('no')],...(!required?[['na',t('na')]]:[])],required:true});}
function billing(){return accordion('billing',t('billing'),callout(t('billingNote'))+fields(field('pan',t('pan'),{required:false,readonly:true})+field('gst',t('gst'),{required:false,readonly:true})+field('uin',t('uin'),{required:false,readonly:true})+field('billing_registered',t('registered'),{required:false,opts:[['yes',t('yes')],['no',t('no')]]})+field('billing_hsn',t('hsn'),{required:false})+field('billing_sac',t('sac'),{required:false})+field('billing_activity',t('activity'),{required:false})+field('billing_description',t('activityDesc'),{required:false})+field('billing_branch',t('branch'),{required:false})));}
function docsPage(){
 const groups=proofGroups();
 return callout(t('docsNote'))+section(t('notifications'),fields(field('paymentMode',t('paymentMode'),{opts:[['online',t('online')]]})+field('sms',t('sms'),{type:'tel',maxlen:10,placeholder:'0000000000'})))+
 section(t('formD'),fields(yesNo('formD',true)))+
 section(t('ageProof'),groups.slice(0,2).map(g=>proofGroup(...g)).join(''))+
 section(t('addressProof'),fields(yesNo('brideJurisdiction',true)+yesNo('groomJurisdiction',true))+groups.slice(2,4).map(g=>proofGroup(...g)).join(''))+
 section(t('witnessProof'),groups.slice(4).map(g=>proofGroup(...g)).join(''))+
 section(t('additional'),fields(answerItems().slice(3).map(([k,r])=>yesNo(k,r)).join('')))+billing();
}
function reviewItem(label,value){return '<div class="review-item"><span>'+e(label)+'</span><strong>'+e(value||t('notEntered'))+'</strong></div>';}
function reviewCard(title,idx,items){return '<section class="review-card"><div class="review-head"><span>'+e(title)+'</span><button type="button" class="link-btn" data-edit="'+idx+'">'+e(t('edit'))+'</button></div><div class="review-grid">'+items.join('')+'</div></section>';}
function fullName(p){return ['title','first','middle','last'].map(k=>data[p+k]).filter(Boolean).join(' ');}
function address(p,venue=false){return addressKeys.map(k=>data[venue&&k==='building'?'venue':p+k]).filter(Boolean).join(', ');}
function reviewContact(p,office=false){return [reviewItem(t(office?'officeTel':'residentialTel'),[data[p+'std'],data[p+'phone']].filter(Boolean).join(' ')),reviewItem(t('mobile'),data[p+'mobile']),reviewItem(t('email'),data[p+'email'])];}
function reviewOffice(p){return data[p+'officeNA']?[reviewItem(t('office'),t('na'))]:[reviewItem(t('office'),address(p+'o')),...reviewContact(p+'o',true)];}
function reviewPerson(p){return [reviewItem(t('name'),fullName(p)),reviewItem(t('marathiName'),fullName(p+'mr')),reviewItem(t('otherName'),fullName(p+'alias')),reviewItem(t('dob'),Pickers.displayDate(data[p+'dob'])),reviewItem(t('age'),ageLabel(data[p+'dob'])),reviewItem(t('religion'),data[p+'religion']),reviewItem(t('adoption'),data[p+'adoption']),reviewItem(t('civil'),data[p+'civil']),reviewItem(t('occupation'),data[p+'occupation']),reviewItem(t('aadhaar'),data[p+'aadhaar']),reviewItem(t(p==='w'?'wifeAddress':'address'),address(p)),...reviewContact(p),...reviewOffice(p)];}
function reviewParent(p){return [reviewItem(t('name'),fullName(p)),reviewItem(t('dob'),Pickers.displayDate(data[p+'dob'])),reviewItem(t('age'),ageLabel(data[p+'dob'])),reviewItem(t('address'),address(p)),...reviewContact(p)];}
function reviewPage(){
 return reviewCard(t('marriageStep'),0,[reviewItem(t('date'),Pickers.displayDate(data.date)),reviewItem(t('ward'),data.ward),reviewItem(t('law'),data.law==='mr1998'?t('law1'):t('law2')),reviewItem(t('type'),t(data.type)),reviewItem(t('venue'),address('',true)),...reviewContact(''),reviewItem(t('officeTel'),[data.ostd,data.ophone].filter(Boolean).join(' '))])+
 ['h','w'].map((p,i)=>reviewCard(t(i===0?'husbandStep':'wifeStep'),i+1,reviewPerson(p))+(data.law==='anand1909'?reviewCard(t(i===0?'husbandStep':'wifeStep')+' — '+t('parentFather'),i+1,reviewParent(p+'f'))+reviewCard(t(i===0?'husbandStep':'wifeStep')+' — '+t('parentMother'),i+1,reviewParent(p+'m')):'')).join('')+
 witnessNumbers().map(i=>{const p='v'+i;return reviewCard(t('witness')+' '+i,3,[reviewItem(t('name'),fullName(p)),reviewItem(t('relation'),data[p+'relation']),reviewItem(t('occupation'),data[p+'occupation']),reviewItem(t('aadhaar'),data[p+'aadhaar']),reviewItem(t('address'),address(p)),...reviewContact(p),...reviewOffice(p)]);}).join('')+
 (data.law==='mr1998'?reviewCard(t('priestDetails'),3,[...reviewParent('pr'),reviewItem(t('religionGeneral'),data.prreligion)]):'')+
 reviewCard(t('docStep'),4,[reviewItem(t('paymentMode'),t(data.paymentMode)),reviewItem(t('sms'),data.sms),...answerItems().map(([k])=>reviewItem(t(k),t(data['doc_'+k]||'notEntered'))),...proofGroups().map(([p,l,a])=>reviewItem(t(l),a.filter(k=>data[p+'_'+k]).map(t).join(', ')))])+
 (Object.keys(data).some(k=>k.startsWith('billing_')&&data[k])?reviewCard(t('billing'),4,[reviewItem(t('registered'),t(data.billing_registered||'notEntered')),reviewItem(t('hsn'),data.billing_hsn),reviewItem(t('sac'),data.billing_sac),reviewItem(t('activity'),data.billing_activity),reviewItem(t('activityDesc'),data.billing_description),reviewItem(t('branch'),data.billing_branch)]):'')+
 checkbox('consent',t('confirm'),'',true);
}

function receiptLine(label,value){return '<div class="receipt-line"><span>'+e(label)+'</span><strong>'+e(value)+'</strong></div>';}
function paymentPage(){const charge=data.type==='general'?t('noSurcharge'):'₹2,500';if(completed)return '<div class="result"><div class="success-circle" aria-hidden="true">✓</div><h3>'+e(t('confirmation'))+'</h3><p>'+e(t('confirmationDesc'))+'</p><div class="receipt"><div class="receipt-title">'+e(t('sampleRef'))+'</div><div class="receipt-id">DEMO-MR-0001</div>'+receiptLine(t('ward'),data.ward)+receiptLine(t('type'),t(data.type))+receiptLine(t('appointment'),t('appointmentSample'))+receiptLine(t('paymentStatus'),t('simulated'))+'</div>'+callout(t('finishNote'))+'</div>';return '<div class="receipt"><div class="receipt-title">'+e(t('sampleRef'))+'</div><div class="receipt-id">DEMO-MR-0001</div>'+receiptLine(t('ward'),data.ward)+receiptLine(t('type'),t(data.type))+receiptLine(t('baseFee'),t('setByBMC'))+receiptLine(t('surcharge'),charge)+'</div>'+callout(t('noticePay'),true);}
const pages=[marriagePage,()=>personPage('h'),()=>personPage('w'),witnessPage,docsPage,reviewPage,paymentPage];
function renderProgress(){
 const done=completed?7:Math.min(maxStep,6);const pct=Math.round(done/7*100);
 const html='<div class="progress-details"><span>'+done+' '+e(t('of'))+' 7 '+e(t('completed'))+'</span><strong>'+pct+'%</strong></div><div class="progress-track" role="progressbar" aria-label="'+e(t('progress'))+'" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><div class="progress-fill" style="width:'+pct+'%"></div></div>';
 $('sideProgress').innerHTML='<div class="side-progress">'+html+'</div>';
 $('mobileProgress').innerHTML=html;
 $('stepNav').innerHTML=steps.map((s,i)=>'<button type="button" class="step-link '+(stepIndex===i?'active ':i<maxStep||completed?'done':'')+'" '+(stepIndex===i?'aria-current="step" ':'')+(i>maxStep||submitted&&i<6?'disabled ':'')+'data-step="'+i+'"><span class="step-num">'+(i<maxStep&&stepIndex!==i||completed?'✓':i+1)+'</span><span class="step-label">'+e(t(s))+'</span></button>').join('');
}
function render({focus=false}={}){
 Pickers.close();
 document.documentElement.lang=language;
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 $('language').textContent=language==='en'?'मराठी':'English';
 $('language').setAttribute('aria-label',language==='en'?'Switch to Marathi':'Switch to English');
 renderProgress();
 let primary=returnToReview&&stepIndex<5?t('saveReview'):stepIndex===5?t('submitDemo'):stepIndex===6?t('simPayment'):t('continue');
 const actions=completed?'<button class="secondary" type="button" id="printBtn">'+e(t('print'))+'</button><button class="primary" type="button" id="startOverBtn">'+e(t('startOver'))+'</button>':(stepIndex>0&&!submitted?'<button class="secondary" type="button" id="backBtn">'+e(t('back'))+'</button>':'')+'<button class="primary" type="submit" id="nextBtn">'+e(primary)+'</button>';
 $('stepPanel').innerHTML='<div class="panel-top"><div class="eyebrow">'+e(t('step'))+' '+(stepIndex+1)+' '+e(t('of'))+' 7</div><h2 tabindex="-1" id="stepHeading">'+e(t(steps[stepIndex]))+'</h2><p>'+e(t(descriptions[stepIndex]))+'</p></div><form id="registrationForm" novalidate><div class="panel-body">'+errorSummary()+pages[stepIndex]()+'</div><div class="panel-footer"><span class="foot-note">'+e(returnToReview&&stepIndex<5?t('readyForReview'):stepIndex<6?t('nextStep')+': '+t(steps[stepIndex+1]):t('dataNote'))+'</span><div class="button-group">'+actions+'</div></div></form>';
 if(focus){$('stepHeading').focus({preventScroll:true});$('stepPanel').scrollIntoView({behavior:'instant',block:'start'});}
 const form=$('registrationForm');
 form.addEventListener('input',handleInput);
 form.addEventListener('change',handleChange);
 form.addEventListener('submit',event=>{event.preventDefault();advance();});
 if($('backBtn'))$('backBtn').onclick=()=>go(stepIndex-1);
 if($('printBtn'))$('printBtn').onclick=()=>window.print();
 if($('startOverBtn'))$('startOverBtn').onclick=()=>{init();render({focus:true});};
 $('stepPanel').querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>go(Number(b.dataset.edit),true));
 $('stepNav').querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>go(Number(b.dataset.step)));
 $('stepPanel').querySelectorAll('[data-copy-from]').forEach(b=>b.onclick=()=>copyAddress(b.dataset.copyFrom,b.dataset.copyTo));
 $('stepPanel').querySelectorAll('[data-group]').forEach(d=>d.addEventListener('toggle',()=>expanded.set(d.dataset.group,d.open)));

 if($('toggleWitness'))$('toggleWitness').onclick=()=>{data.extraWitness=!data.extraWitness;data.consent=false;errors={};if(data.extraWitness)expanded.set('v4',true);render();$('toggleWitness')?.focus({preventScroll:true});};
}
function errorSummary(){const count=Object.keys(errors).length;return count?'<div class="error-summary" role="alert" id="errorSummary"><span class="question" aria-hidden="true">!</span><strong>'+e(t('reviewErrors'))+' ('+count+')</strong></div>':'';}
function handleInput(event){
 const el=event.target;if(!el.name)return;
 data[el.name]=el.type==='checkbox'?el.checked:el.value;
 if(el.name!=='consent'&&stepIndex<5)data.consent=false;
 if(errors[el.name]){
  delete errors[el.name];el.removeAttribute('aria-invalid');const f=el.closest('.field');f?.classList.remove('error');
  const msg=f?.querySelector('.error-msg')||el.closest('.check-row')?.querySelector('.error-msg');
  if(msg){if(f?.dataset.hint){msg.className='hint';msg.textContent=f.dataset.hint;}else msg.remove();}
  const summary=$('errorSummary');if(summary){if(Object.keys(errors).length)summary.querySelector('strong').textContent=t('reviewErrors')+' ('+Object.keys(errors).length+')';else summary.remove();}
 }
}
function copyAddress(from,to){
 if(['building','street','area','city','state','country'].some(k=>!data[from+k])){toast(t('copyError'));return;}
 addressKeys.forEach(k=>{data[to+k]=data[from+k]||'';delete errors[to+k];});data.consent=false;render();
 document.querySelector('[data-copy-to="'+to+'"]')?.focus({preventScroll:true});toast(t('addressCopied'));
}
function handleChange(event){
 const el=event.target;
 if(el.name==='type')document.querySelectorAll('.choice').forEach(c=>c.classList.toggle('selected',c.querySelector('input').checked));
 if(el.type==='checkbox')el.closest('.check-row')?.classList.toggle('checked',el.checked);
 if(el.name?.endsWith('dob')){const output=$(el.name.slice(0,-3)+'age');if(output)output.textContent=ageLabel(el.value)||'—';}
 if(el.name?.endsWith('officeNA')){render();Pickers.focusField(el.id)?.focus({preventScroll:true});}
}
// Validate every active field, including fields in collapsed groups. On final
// review, rerun the earlier steps against current data to catch law changes.
function collectErrors(form,index){
 const found={};
 for(const el of form.elements){
  if(!el.name||el.disabled||el.type==='radio')continue;
  const v=el.type==='checkbox'?el.checked:String(el.value).trim();
  if((el.required||el.dataset.required==='true')&&!v)found[el.name]=el.type==='checkbox'?t('checkRequired'):t('required');
  else if(v&&(el.type==='date'||el.dataset.pickerValue==='date')&&(!/^\d{4}-\d{2}-\d{2}$/.test(v)||v>today()))found[el.name]=t('invalidDate');
  else if(v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))found[el.name]=t('invalidEmail');
  else if(v&&el.type==='tel'&&!/^\d{10}$/.test(v))found[el.name]=t('invalidPhone');
  else if(v&&el.name.endsWith('pin')&&data[el.name.slice(0,-3)+'country']==='India'&&!/^\d{6}$/.test(v))found[el.name]=t('invalidPin');
  else if(v&&el.name.endsWith('dob')&&(ageMonths(v)===null||(['hdob','wdob'].includes(el.name)&&ageAtMarriage(v)<(el.name==='hdob'?21:18))))found[el.name]=t('invalidAge');
 }
 if(index===4)for(const [p,,items] of proofGroups())if(!items.some(k=>data[p+'_'+k]))found[p]=t('proofError');
 return found;
}
function showErrors(){
 const first=Object.keys(errors)[0];render();
 const target=Pickers.focusField(first)||document.getElementById(first)||$('registrationForm').elements.namedItem(first);
 const details=target?.closest('details');if(details)details.open=true;
 (target?.matches('fieldset')?target.querySelector('input'):target)?.focus();
 target?.scrollIntoView({block:'center'});
}
function validate(){
 errors=collectErrors($('registrationForm'),stepIndex);
 if(Object.keys(errors).length){showErrors();return false;}
 return true;
}
function revalidateAll(){
 for(let index=0;index<5;index++){
  const form=document.createElement('form');form.innerHTML=pages[index]();
  const found=collectErrors(form,index);
  if(Object.keys(found).length){stepIndex=index;returnToReview=true;data.consent=false;errors=found;showErrors();return false;}
 }
 return true;
}
function go(i,editMode=false){if(i<0||i>maxStep||submitted&&i<6)return;if(i>stepIndex&&!validate())return;errors={};returnToReview=editMode;stepIndex=i;render({focus:true});}
function advance(){
 if(!validate())return;
 if(stepIndex===6){completed=true;render({focus:true});return;}
 if(returnToReview&&stepIndex<5){returnToReview=false;stepIndex=5;render({focus:true});return;}
 if(stepIndex===5){
  if(!revalidateAll())return;
  submitted=true;
 }
 stepIndex++;maxStep=Math.max(maxStep,stepIndex);errors={};render({focus:true});
}
function showDialog(title,content,confirmAction=null){
 $('dialogTitle').textContent=title;$('dialogBody').innerHTML=content;
 $('dialogClose').textContent=confirmAction?t('cancel'):t('close');$('dialogClose').className=confirmAction?'secondary':'primary';
 const confirm=$('dialogConfirm');confirm.hidden=!confirmAction;confirm.textContent=t('restart');confirm.onclick=confirmAction?()=>{$('infoDialog').close();confirmAction();}:null;
 $('infoDialog').showModal();
}
function toast(message){$('toast').textContent=message;$('toast').hidden=false;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('toast').hidden=true,3000);}
function loadSample(){
 init();
 Object.assign(data,{date:'2022-02-12',ward:'L',law:'mr1998',type:'general',venue:'Sample Community Hall',houseNo:'12',street:'Example Road',area:'Kurla East',pin:'400024',paymentMode:'online',sms:'0000000000'});
 const occ='Professional, Technical and related workers';
 const demoPerson=(p,first,last,title,dob)=>Object.assign(data,{[p+'title']:title,[p+'first']:first,[p+'middle']:'Demo',[p+'last']:last,[p+'dob']:dob,[p+'religion']:'Hindu',[p+'civil']:'Unmarried',[p+'occupation']:occ,[p+'building']:'Sample Residency',[p+'houseNo']:'101',[p+'street']:'Example Road',[p+'area']:'Kurla East',[p+'pin']:'400024',[p+'mobile']:'0000000000',[p+'email']:p+'-demo@example.com'});
 demoPerson('h','Aarav','Shah','Mr.','1994-03-12');
 demoPerson('w','Meera','Patel','Ms.','1996-07-22');
 Object.assign(data,{hmrtitle:'Mr.',hmrfirst:'आरव',hmrmiddle:'डेमो',hmrlast:'शाह',wmrtitle:'Ms.',wmrfirst:'मीरा',wmrmiddle:'डेमो',wmrlast:'पटेल'});
 for(let i=1;i<=4;i++){demoPerson('v'+i,'Witness'+i,'Example','Mr.','1989-01-01');data['v'+i+'relation']='Friend';}
 demoPerson('hf','Parent','Shah','Mr.','1965-01-01');demoPerson('hm','Parent','Shah','Mrs.','1968-01-01');
 demoPerson('wf','Parent','Patel','Mr.','1966-01-01');demoPerson('wm','Parent','Patel','Mrs.','1969-01-01');
 demoPerson('pr','Priest','Example','Mr.','1975-01-01');
 for(const [p,,items] of proofGroups())data[p+'_'+items[0]]=true;
 data.res_v4_ration=true;
 for(const [key] of answerItems())data['doc_'+key]=['formD','brideJurisdiction','groomJurisdiction','weddingCard','priest','photos'].includes(key)?'yes':'na';
 data.doc_nikah='yes';
 render({focus:true});toast(t('sampleLoaded'));
}
$('language').onclick=()=>{language=language==='en'?'mr':'en';errors={};render();};
$('textSize').onclick=()=>{textLarge=!textLarge;document.documentElement.style.setProperty('--font',textLarge?'18px':'16px');$('textSize').setAttribute('aria-pressed',String(textLarge));};
$('helpButton').onclick=()=>showDialog(t('help'),'<p>'+e(t('helpText'))+'</p><p><a target="_blank" rel="noopener" href="https://portal.mcgm.gov.in/irj/portal/anonymous/qlmrprocess?guest_user=english">'+e(t('legal'))+'</a></p>');
$('docsButton').onclick=()=>showDialog(t('docStep'),'<p>'+e(t('docsNote'))+'</p><ul>'+[...proofGroups().map(([,k])=>k),...answerItems().map(([k])=>k)].map(k=>'<li>'+e(t(k))+'</li>').join('')+'</ul>');
$('demoFill').onclick=loadSample;
$('resetButton').onclick=()=>showDialog(t('resetTitle'),'<p>'+e(t('resetBody'))+'</p>',()=>{init();render({focus:true});});
$('dialogClose').onclick=()=>$('infoDialog').close();
$('infoDialog').querySelector('.close').onclick=()=>$('infoDialog').close();
init();render();
