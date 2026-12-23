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
Object.assign(T,{nextStep:['Next','पुढील'],saveReview:['Save & return to review','जतन करा व अर्ज तपासा'],copyAddress:['Use husband’s residential address','वराचा निवासी पत्ता वापरा'],addressCopied:['Residential address copied. You can edit it below.','निवासी पत्ता प्रतिलिपी केला. खाली बदल करू शकता.'],addWitness:['Add another witness','आणखी साक्षीदार जोडा'],removeWitness:['Remove witness 4','साक्षीदार ४ काढा'],reviewErrors:['Please review the highlighted fields','कृपया दर्शवलेली माहिती तपासा'],mandatoryMissing:['Some required documents or age information needs review before submission.','अर्ज सादर करण्यापूर्वी आवश्यक कागदपत्रे किंवा वयाची माहिती तपासा.'],cancel:['Cancel','रद्द करा'],resetTitle:['Restart this demonstration?','हा नमुना पुन्हा सुरू करायचा?'],resetBody:['This clears all information entered in this demonstration.','या नमुन्यात भरलेली सर्व माहिती साफ होईल.'],readyForReview:['Changes will be saved to this demo only.','बदल फक्त या नमुन्यात जतन होतील.'],notChecked:['Not selected','निवडलेले नाही'],reviewConsent:['Review all details before simulated submission.','नमुना अर्ज सादर करण्यापूर्वी सर्व माहिती तपासा.'],sampleHint:['Use a fictional application to explore the complete journey.','संपूर्ण प्रक्रिया पाहण्यासाठी काल्पनिक अर्ज वापरा.'],copyError:['Complete the husband’s residential address first.','प्रथम वराचा निवासी पत्ता पूर्ण करा.'],independent:['Independent design proposal · Not official','स्वतंत्र डिझाइन प्रस्ताव · अधिकृत नाही']});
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
const occupationOpts=()=>i18nOptions([['Professional or technical','Professional / technical','व्यावसायिक / तांत्रिक'],['Administrative or managerial','Administrative / managerial','प्रशासकीय / व्यवस्थापकीय'],['Clerical','Clerical','लिपिक'],['Sales','Sales','विक्री'],['Service','Service','सेवा'],['Agriculture','Agriculture','शेती'],['Transport','Transport','वाहतूक'],['Production','Production','उत्पादन'],['Not working','Not working','नोकरी नाही'],['Other','Other','इतर']]);
const statusOpts=()=>i18nOptions([['Unmarried','Unmarried','अविवाहित'],['Divorced','Divorced','घटस्फोटित'],['Widowed','Widowed','विधुर / विधवा'],['Married','Married','विवाहित']]);
const idOpts=()=>i18nOptions([['Sample ID','Fictional identity proof','काल्पनिक ओळख पुरावा'],['Sample passport','Fictional passport','काल्पनिक पासपोर्ट'],['Other sample proof','Other fictional proof','इतर काल्पनिक पुरावा']]);
const stateOpts=()=>i18nOptions([['Maharashtra','Maharashtra','महाराष्ट्र'],['Gujarat','Gujarat','गुजरात'],['Karnataka','Karnataka','कर्नाटक'],['Goa','Goa','गोवा'],['Other','Other','इतर']]);
const countryOpts=()=>i18nOptions([['India','India','भारत'],['Other','Other','इतर']]);
const wards=['A','B','C','D','E','FN','FS','GN','GS','HE','HW','KE','KN','KW','L','ME','MW','N','PE','PN','PS','RC','RN','RS','S','T'];
function init(){data={city:'Mumbai',state:'Maharashtra',country:'India',type:'general',hcity:'Mumbai',hstate:'Maharashtra',hcountry:'India',wcity:'Mumbai',wstate:'Maharashtra',wcountry:'India',hofficeNA:true,wofficeNA:true};for(let i=1;i<=3;i++){data['v'+i+'city']='Mumbai';data['v'+i+'state']='Maharashtra';data['v'+i+'country']='India';}stepIndex=0;maxStep=0;submitted=false;completed=false;returnToReview=false;errors={};}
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
function addressFields(p){return fields(field(p+'building',t('building'),{placeholder:t('buildingPlace')})+field(p+'street',t('street'),{placeholder:t('streetPlace')})+field(p+'area',t('area'),{placeholder:t('areaPlace')})+field(p+'city',t('city'))+field(p+'state',t('state'),{opts:stateOpts()})+field(p+'pin',t('pin'),{maxlen:6})+field(p+'country',t('country'),{opts:countryOpts()}));}
function marriagePage(){
 return note()+fields(field('date',t('date'),{type:'date',hint:t('dateHint')})+field('ward',t('ward'),{opts:wards.map(w=>[w,w+' '+(language==='mr'?'विभाग':'Ward')]),hint:t('wardHint')})+field('law',t('law'),{full:true,opts:[['mr1998',t('law1')],['anand1909',t('law2')]]}))+
 section(t('type'),'<div class="choice-group" role="radiogroup" aria-label="'+e(t('type'))+'"><div class="choices">'+types.map(([v,label,sub,fee])=>'<label class="choice '+(data.type===v?'selected':'')+'"><span class="choice-heading"><input name="type" type="radio" value="'+v+'" '+(data.type===v?'checked':'')+'>'+e(t(label))+'</span><span class="choice-sub">'+e(t(sub))+'</span><span class="fee">'+e(t(fee))+'</span></label>').join('')+'</div></div>'+callout(t('feeNote')))+
 section(t('venueSection'),fields(field('venue',t('venue'),{full:true,placeholder:t('addressPlace')})+field('street',t('street'),{placeholder:t('streetPlace')})+field('area',t('area'),{placeholder:t('areaPlace')})+field('city',t('city'))+field('state',t('state'),{opts:stateOpts()})+field('pin',t('pin'),{maxlen:6})+field('country',t('country'),{opts:countryOpts()})));
}
function ageAtMarriage(dob){if(!dob||!data.date)return '';const b=new Date(dob),m=new Date(data.date);let n=m.getUTCFullYear()-b.getUTCFullYear();if(m.getUTCMonth()<b.getUTCMonth()||(m.getUTCMonth()===b.getUTCMonth()&&m.getUTCDate()<b.getUTCDate()))n--;return Number.isFinite(n)&&n>=0?n:'';}
function personPage(p){
 const age=ageAtMarriage(data[p+'dob']);
 return note()+section(t('personal'),fields(
 field(p+'title',t('title'),{opts:options(['Mr.','Mrs.','Ms.','Dr.'])})+field(p+'first',t('first'))+field(p+'middle',t('middle'))+field(p+'last',p==='w'?t('maiden'):t('last'))+field(p+'marathi',t('marathiName'),{required:false,full:true})+field(p+'dob',t('dob'),{type:'date',hint:age!==''?t('age')+': '+age+' '+t('years'):''})+field(p+'religion',t('religion'),{opts:religionOpts()})+field(p+'adoption',t('adoption'),{opts:religionOpts(),required:false})+field(p+'civil',t('civil'),{opts:statusOpts()})+field(p+'occupation',t('occupation'),{opts:occupationOpts()})+field(p+'id',t('identity'),{opts:idOpts(),hint:t('identityHint')})))+
 section(t('address'),(p==='w'?'<div class="copy-address-row"><button type="button" class="secondary compact" id="copyAddress">'+e(t('copyAddress'))+'</button></div>':'')+addressFields(p))+
 section(t('contact'),fields(field(p+'mobile',t('mobile'),{type:'tel',maxlen:10,placeholder:'0000000000'})+field(p+'email',t('email'),{type:'email',placeholder:'demo@example.com',hint:t('sampleEmail')})))+
 section(t('office'),'<label class="check-row '+(data[p+'officeNA']?'checked':'')+'"><input type="checkbox" name="'+p+'officeNA" '+(data[p+'officeNA']?'checked':'')+'><span>'+e(t('officeNA'))+'</span></label>'+(data[p+'officeNA']?'':fields(field(p+'office',t('office'),{type:'textarea',full:true}))));
}
function witnessNumbers(){return data.extraWitness?[1,2,3,4]:[1,2,3];}
function witnessPage(){
 return note()+witnessNumbers().map(i=>{const p='v'+i;return '<section class="witness-card"><h3>'+e(t('witness'))+' '+i+'</h3>'+fields(field(p+'name',t('name'))+field(p+'relation',t('relation'),{required:false})+field(p+'occupation',t('occupation'),{opts:occupationOpts()})+field(p+'id',t('identity'),{opts:idOpts(),hint:t('identityHint')})+field(p+'address',t('address'),{type:'textarea',full:true}))+ '</section>';}).join('')+'<div class="witness-actions"><button type="button" class="secondary compact" id="toggleWitness">'+e(t(data.extraWitness?'removeWitness':'addWitness'))+'</button></div>'+section(t('officiant'),fields(field('officiant',t('name'),{required:false})+field('officiantContact',t('mobile'),{required:false,type:'tel',maxlen:10})))+callout(t('docsNote'));
}
function docList(){let arr=[['ageProof','ageProofDesc',true],['addressProof','addressProofDesc',true],['witnessProof','witnessProofDesc',true],['weddingCard','',true],['photos','',true],['priest','',false]];if(data.hreligion==='Muslim'&&data.wreligion==='Muslim')arr.push(['nikah','',true]);arr.push(['additional','additionalDesc',false]);return arr;}
function checkbox(key,label,desc,required){return '<label class="check-row '+(data[key]?'checked':'')+'"><input type="checkbox" name="'+e(key)+'" '+(data[key]?'checked ':'')+(required?'required ':'')+(errors[key]?'aria-invalid="true" ':'')+'><span><strong>'+e(label)+(required?'<span class="required"> *</span>':'')+'</strong>'+(desc?'<small>'+e(desc)+'</small>':'')+(errors[key]?'<small class="error-msg">'+e(errors[key])+'</small>':'')+'</span></label>';}
function docsPage(){return callout(t('docsNote'))+docList().map(([k,d,r])=>checkbox('doc_'+k,t(k),d?t(d):'',r)).join('');}
function reviewItem(label,value){return '<div class="review-item"><span>'+e(label)+'</span><strong>'+e(value||t('notEntered'))+'</strong></div>';}
function reviewCard(title,idx,items){return '<section class="review-card"><div class="review-head"><span>'+e(title)+'</span><button type="button" class="link-btn" data-edit="'+idx+'">'+e(t('edit'))+'</button></div><div class="review-grid">'+items.join('')+'</div></section>';}
function fullName(p){return [data[p+'first'],data[p+'middle'],data[p+'last']].filter(Boolean).join(' ');}
function address(p){return ['building','street','area','city','state','pin','country'].map(k=>data[p+k]).filter(Boolean).join(', ');}
function reviewPage(){
 const relationship=(p)=>[reviewItem(t('title'),data[p+'title']),reviewItem(t('name'),fullName(p)),reviewItem(t('marathiName'),data[p+'marathi']),reviewItem(t('dob'),Pickers.displayDate(data[p+'dob'])),reviewItem(t('age'),ageAtMarriage(data[p+'dob'])+' '+t('years')),reviewItem(t('religion'),data[p+'religion']),reviewItem(t('adoption'),data[p+'adoption']),reviewItem(t('civil'),data[p+'civil']),reviewItem(t('occupation'),data[p+'occupation']),reviewItem(t('identity'),data[p+'id']),reviewItem(t('address'),address(p)),reviewItem(t('mobile'),data[p+'mobile']),reviewItem(t('email'),data[p+'email']),reviewItem(t('office'),data[p+'officeNA']?t('notApplicable'):data[p+'office'])];
 return reviewCard(t('marriageStep'),0,[reviewItem(t('date'),Pickers.displayDate(data.date)),reviewItem(t('ward'),data.ward),reviewItem(t('law'),data.law==='mr1998'?t('law1'):t('law2')),reviewItem(t('type'),t(data.type)),reviewItem(t('venue'),[data.venue,data.street,data.area,data.city,data.state,data.pin,data.country].filter(Boolean).join(', '))])+['h','w'].map((p,i)=>reviewCard(t(i===0?'husbandStep':'wifeStep'),i+1,relationship(p))).join('')+
 reviewCard(t('witnessStep'),3,[...witnessNumbers().flatMap(i=>{let p='v'+i;return [reviewItem(t('witness')+' '+i,data[p+'name']),reviewItem(t('relation'),data[p+'relation']),reviewItem(t('occupation'),data[p+'occupation']),reviewItem(t('identity'),data[p+'id']),reviewItem(t('address'),data[p+'address'])];}),reviewItem(t('officiant'),data.officiant),reviewItem(t('mobile'),data.officiantContact)])+reviewCard(t('docStep'),4,docList().map(([k])=>reviewItem(t(k),t(data['doc_'+k]?'checked':'notChecked'))))+checkbox('consent',t('confirm'),'',true);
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
 if($('copyAddress'))$('copyAddress').onclick=copyAddress;
 if($('toggleWitness'))$('toggleWitness').onclick=()=>{data.extraWitness=!data.extraWitness;data.consent=false;errors={};render();$('toggleWitness')?.focus({preventScroll:true});};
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
function copyAddress(){
 const keys=['building','street','area','city','state','pin','country'];
 if(keys.some(k=>!data['h'+k])){toast(t('copyError'));return;}
 keys.forEach(k=>{data['w'+k]=data['h'+k];delete errors['w'+k];});data.consent=false;render();$('copyAddress')?.focus({preventScroll:true});toast(t('addressCopied'));
}
function handleChange(event){const el=event.target;if(el.name==='type')document.querySelectorAll('.choice').forEach(c=>c.classList.toggle('selected',c.querySelector('input').checked));if(el.type==='checkbox')el.closest('.check-row')?.classList.toggle('checked',el.checked);if(el.name==='hofficeNA'||el.name==='wofficeNA'||el.name==='hdob'||el.name==='wdob'){render();Pickers.focusField(el.id)?.focus({preventScroll:true});}}
function validate(){
 errors={};
 const form=$('registrationForm');
 for(const el of form.elements){
  if(!el.name||el.disabled||el.type==='radio')continue;
  const v=el.type==='checkbox'?el.checked:String(el.value).trim();
  if((el.required||el.dataset.required==='true')&&!v)errors[el.name]=el.type==='checkbox'?t('checkRequired'):t('required');
  else if(v&&(el.type==='date'||el.dataset.pickerValue==='date')&&(!/^\d{4}-\d{2}-\d{2}$/.test(v)||v>today()))errors[el.name]=t('invalidDate');
  else if(v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))errors[el.name]=t('invalidEmail');
  else if(v&&el.type==='tel'&&!/^\d{10}$/.test(v))errors[el.name]=t('invalidPhone');
  else if(v&&el.name.endsWith('pin')&&!/^\d{6}$/.test(v))errors[el.name]=t('invalidPin');
  else if(v&&(el.name==='hdob'||el.name==='wdob')&&(ageAtMarriage(v)===''||ageAtMarriage(v)<(el.name==='hdob'?21:18)))errors[el.name]=t('invalidAge');
 }
 if(Object.keys(errors).length){const first=Object.keys(errors)[0];render();const target=Pickers.focusField(first)||$('registrationForm').elements.namedItem(first);target?.focus();target?.scrollIntoView({block:'center'});return false;}return true;
}
function go(i,editMode=false){if(i<0||i>maxStep||submitted&&i<6)return;if(i>stepIndex&&!validate())return;errors={};returnToReview=editMode;stepIndex=i;render({focus:true});}
function advance(){
 if(!validate())return;
 if(stepIndex===6){completed=true;render({focus:true});return;}
 if(returnToReview&&stepIndex<5){returnToReview=false;stepIndex=5;render({focus:true});return;}
 if(stepIndex===5){
  const badAge=['h','w'].find(p=>ageAtMarriage(data[p+'dob'])===''||ageAtMarriage(data[p+'dob'])<(p==='h'?21:18));
  const badDocs=docList().some(([k,,required])=>required&&!data['doc_'+k]);
  if(badAge||badDocs){toast(t('mandatoryMissing'));data.consent=false;go(badAge==='h'?1:badAge==='w'?2:4,true);return;}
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
 init();Object.assign(data,{date:'2022-02-12',ward:'L',law:'mr1998',type:'general',venue:'Sample Community Hall',street:'Example Road',area:'Kurla East',pin:'400024'});
 for(const [p,first,middle,last,sex,dob] of [['h','Aarav','Demo','Shah','Mr.','1994-03-12'],['w','Meera','Demo','Patel','Ms.','1996-07-22']])Object.assign(data,{[p+'title']:sex,[p+'first']:first,[p+'middle']:middle,[p+'last']:last,[p+'dob']:dob,[p+'religion']:'Hindu',[p+'civil']:'Unmarried',[p+'occupation']:'Professional or technical',[p+'id']:'Sample ID',[p+'building']:'Sample Residency',[p+'street']:'Example Road',[p+'area']:'Kurla East',[p+'pin']:'400024',[p+'mobile']:'0000000000',[p+'email']:p+'-demo@example.com'});
 for(let i=1;i<=3;i++){Object.assign(data,{['v'+i+'name']:'Demo Witness '+i,['v'+i+'relation']:'Friend',['v'+i+'occupation']:'Professional or technical',['v'+i+'id']:'Sample ID',['v'+i+'address']:'Sample Residency, Example Road, Mumbai'});}
 data.officiant='Demo Officiant';
 docList().forEach(([k,,r])=>data['doc_'+k]=r);
 render({focus:true});toast(t('sampleLoaded'));
}
$('language').onclick=()=>{language=language==='en'?'mr':'en';errors={};render();};
$('textSize').onclick=()=>{textLarge=!textLarge;document.documentElement.style.setProperty('--font',textLarge?'18px':'16px');$('textSize').setAttribute('aria-pressed',String(textLarge));};
$('helpButton').onclick=()=>showDialog(t('help'),'<p>'+e(t('helpText'))+'</p><p><a target="_blank" rel="noopener" href="https://portal.mcgm.gov.in/irj/portal/anonymous/qlmrprocess?guest_user=english">'+e(t('legal'))+'</a></p>');
$('docsButton').onclick=()=>showDialog(t('docStep'),'<p>'+e(t('docsNote'))+'</p><ul>'+docList().map(([k])=>'<li>'+e(t(k))+'</li>').join('')+'</ul>');
$('demoFill').onclick=loadSample;
$('resetButton').onclick=()=>showDialog(t('resetTitle'),'<p>'+e(t('resetBody'))+'</p>',()=>{init();render({focus:true});});
$('dialogClose').onclick=()=>$('infoDialog').close();
$('infoDialog').querySelector('.close').onclick=()=>$('infoDialog').close();
init();render();
