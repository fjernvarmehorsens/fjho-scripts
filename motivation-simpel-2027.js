// JavaScript Document 271125

// ============================indsamling af formulardata ====================
	function getMWh()
{
	var MWh = document.getElementById("MWh").value;
	return MWh;
//	console.log(MWh);
	}

/*	function popMWhpris() {
	var Pris = 705.00;
	var localePris = Pris.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
	document.getElementById("MWhpris").innerHTML = localePris; 
		console.log(popMWhpris);
	}
*/
//==============Opdater felter ved ændring============
function updFields(){
	var expReturn = document.getElementById('fremloeb').value;
	document.getElementById('forventetreturtemp').innerHTML = ""+expReturn+"°C";
	var flowReturn = document.getElementById("returtemp").value;
	var returnDiff = flowReturn - expReturn;
	document.getElementById("returdifference").innerHTML = ""+returnDiff+"°C";
    document.getElementById("diffRetur").innerHTML = ""+returnDiff+"%";
    calculate();
    if (returnDiff >= 0) {document.getElementById('MWhdiff2').innerHTML = "Tillæg"}
    else document.getElementById('MWhdiff2').innerHTML = "Fradrag";
//	var divobj = document.getElementById('resultater');
//    divobj.style.display='none';
//    var divres2 = document.getElementById('resultater').className;
//    console.log(divres2);
//    if (divres2 == 'results--expanded') {divres2 = 'results';} 
//    console.log(divres2);
//    document.getElementById('resultater').className = divres2;
//    var divber = document.getElementById('beregner');
//    var divres = document.getElementById('resultater');
//    var clientHeight = divber.clientHeight;
//	document.getElementById('prisberegner').style.height = ""+clientHeight+"px";
}

//=============================validering===================
function validate() {
	
	if (getMWh() === "") {alert("Du skal udfylde dit fjernvarmeforbrug!");}
	else {calculate();}
	return false;
}

//===========================beregning======================

function calculate()
{
	var stripDiff = document.getElementById("returdifference").innerHTML;
	var returnDiff = stripDiff.replace('\°C', '');
//	console.log(stripDiff);
//  console.log(returnDiff);
	// hent MWh-pris fra felt
	var getMWhpris = document.getElementById("MWhpris").innerHTML;
	// erstat , med . bliver til en string
//	console.log(getMWhpris);
	var stripMWhpris = getMWhpris.replace(/,/g, '.').replace('\&nbsp\;kr\.', '');
//	console.log(stripMWhpris);
	var MWhpris = Number(stripMWhpris);
	// erklær tilbage til number til beregning
	var max10pctMWhpris = MWhpris * 1.1;
//	console.log(max10pctMWhpris);
	var min10pctMWhpris = MWhpris * 0.9;
//	console.log(min10pctMWhpris);
	// mwh priser med hhv 10 og 35 pct
	var max10pctMotAdd = MWhpris * 0.1;
//	console.log(max10pctMotAdd);
	var min10pctMotAdd = MWhpris * 0.1 * -1;
//	console.log(min10pctMotAdd);
    var max35pctMWhpris = MWhpris * 1.35;
//  console.log(max35pctMWhpris);
    var min35pctMWhpris = MWhpris * 0.65;
//  console.log(min35pctMWhpris);
    var max35pctMotAdd = MWhpris * 0.35;
//  console.log(max35pctMotAdd);
    var min35pctMotAdd = MWhpris * 0.35 * -1;
//  console.log(min35pctMotAdd);
   
//  Fang antal MWh og normal pris
    var getMWh = document.getElementById("MWh").value;
    var MWh = getMWh.replace(/,/g, '.');
//  console.log(MWh);
    var normalForbrugsPris = MWh * MWhpris;
//  console.log(normalForbrugsPris);
    var localeNormalForbrugsPris = normalForbrugsPris.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
    document.getElementById('normalforbrugspris').innerHTML = ""+localeNormalForbrugsPris+"";

//  MWh-priser med 10 pcts begrænsning
//	var motAdd10pct = returnDiff * 0.01 * MWhpris;
//    if (motAdd10pct > max10pctMotAdd) {motAdd10pct = max10pctMotAdd;}
//	else if (motAdd10pct < min10pctMotAdd) {motAdd10pct = min10pctMotAdd;}
//	var localeMotAdd10pct = motAdd10pct.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
//	document.getElementById('10pctLimitMotivation').innerHTML = ""+localeMotAdd10pct+"";
//  console.log(localeMotAdd10pct);
//	var MWhInkl10pctMot = motAdd10pct + MWhpris;
//	if (MWhInkl10pctMot > max10pctMWhpris) {MWhInkl10pctMot = max10pctMWhpris;}
//	else if (MWhInkl10pctMot < min10pctMWhpris) {MWhInkl10pctMot = min10pctMWhpris;}
//	var localeMWhInkl10pctMot = MWhInkl10pctMot.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
//	document.getElementById('Mwh10pctTotalpris').innerHTML = ""+localeMWhInkl10pctMot+"";
//  console.log(localeMWhInkl10pctMot);

//  Totalpriser med 10 pcts begrænsning    
//    var calcTotal10pctMWh = MWh * MWhInkl10pctMot;
//    var localeMWh10pctPris = calcTotal10pctMWh.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
//    document.getElementById("10pctTotalPris").innerHTML = ""+localeMWh10pctPris+"";
//  console.log(localeMWh10pctPris);
//  Motivationstariffen med 10 pcts begrænsning
//    var calcTotal10pctMot = MWh * motAdd10pct;
//    var localeTotal10pctMot = calcTotal10pctMot.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
//    document.getElementById('10pctMWhmotivation').innerHTML = ""+localeTotal10pctMot+"";
    
    
//  MWh-priser med 35 pcts begrænsning
	var motAdd35pct = returnDiff * 0.01 * MWhpris;
	if (motAdd35pct > max35pctMotAdd) {motAdd35pct = max35pctMotAdd;}
    else if (motAdd35pct < min35pctMotAdd) {motAdd35pct = min10pctMotAdd;}
    var localeMotAdd35pct = motAdd35pct.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
    document.getElementById('35pctLimitMotivation').innerHTML = ""+localeMotAdd35pct+"";
//  console.log(localeMotAdd35pct);
    var MWhInkl35pctMot = motAdd35pct + MWhpris;
    if (MWhInkl35pctMot > max35pctMWhpris) {MWhInkl35pctMot = max35pctMWhpris;}
    else if (MWhInkl35pctMot < min35pctMWhpris) {MWhInkl35pctMot = min35pctMWhpris;}
    var localeMWhInkl35pctMot = MWhInkl35pctMot.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'});
    document.getElementById("Mwh35pctTotalpris").innerHTML = ""+localeMWhInkl35pctMot+"";
//  console.log(localeMWhInkl35pctMot);
    
//  Totalpriser med 35 pcts begrænsning
    var calcTotal35pctMWh = MWh * MWhInkl35pctMot;
    var localeMWh35pctPris = calcTotal35pctMWh.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
    document.getElementById('35pctTotalPris').innerHTML = ""+localeMWh35pctPris+"";
//  console.log(localeMWh35pctPris);
//  Motivationstariffen med 35 pcts begrænsning
    var calcTotal35pctMot = MWh * motAdd35pct;
    var localeTotal35pctMot = calcTotal35pctMot.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
    document.getElementById('35pctMWhmotivation').innerHTML = ""+localeTotal35pctMot+"";
    
	
//===========

    // positiv eller negativ
	// Hvis difference <=0 value = Fordyrelse og background = red
	function posNeg() {
   	var className;
	var tekst;
	var tarifprmwh;
	var valueDiff = returnDiff;
		if (valueDiff > 0) {
       	className = "resultaterbad";
		tekst = "Returtemperaturen er for høj. Dit anlæg spilder energi. Se ovenfor.";
		tarifprmwh = "Motivationstillæg pr. forbrugt MWh:";
		samletperiode = "Samlet motivationstillæg:";
		mwhmotivation = "MWh-pris inkl. motivationstillæg:";
		totalperiodeinklmot = "Samlet forbrugspris inkl. motivationstillæg:";
		}
	else if (valueDiff < 0) {
		className = "resultatergod";
		tekst = "Returtemperaturen er lavere end forventet. Dit anlæg udnytter energien tilfredsstillende.";
		tarifprmwh = "Motivationsfradrag pr. forbrugt MWh:";
		samletperiode = "Samlet motivationsfradrag:";
		mwhmotivation = "MWh-pris med motivationsfradrag:"
		totalperiodeinklmot = "Samlet forbrugspris med motivationsfradrag:";
		}
     else {
        className = "resultaterneutral";
		tekst = "Returtemperaturen er som forventet. Der er plads til forbedringer, men du undgår tillæg.";
		tarifprmwh ="Intet motivationstillæg\/\-fradrag:";
		samletperiode = "Intet motivationstillæg\/\-fradrag:";
		mwhmotivation = "MWh-pris uændret:"
		totalperiodeinklmot ="Samlet forbrugspris uændret:";
	 	 }
		return [className, tekst, tarifprmwh, samletperiode, mwhmotivation, totalperiodeinklmot];
		}


	var diff = posNeg();
	
	document.getElementById("posNeg").innerHTML = diff[1];
	document.getElementById("posNeg").className = diff[0];
 	
	document.getElementById("35pctLimitMotivation").className = diff[0]; 
	document.getElementById("difference").className = diff[0];
    document.getElementById("returdifference").className = diff[0]; 
	
//	document.getElementById("TillaegFradrag").innerHTML = diff[3];
//	document.getElementById("TillaegFradrag").className = diff[0];
//    document.getElementById("10pctMWhmotivation").className = diff[0]; 
	
//	document.getElementById("10PctTarifTotal").innerHTML = diff[4];
//	document.getElementById("10PctTarifTotal").className = diff[0];
//    document.getElementById("Mwh10pctTotalpris").className = diff[0]; 
	
//	document.getElementById("10pctSamletPris").innerHTML = diff[5];
//	document.getElementById("10pctSamletPris").className = diff[0];
//    document.getElementById("10pctTotalPris").className = diff[0]; 
	
//	document.getElementById("10pctLimitTarifPrMWh").innerHTML = diff[2];
//	document.getElementById("10pctLimitTarifPrMWh").className = diff[0];
//    document.getElementById("10pctLimitMotivation").className = diff[0]; 
	
	document.getElementById("TarifPrMWh").innerHTML = diff[2];
	document.getElementById("TarifPrMWh").className = diff[0];
//    document.getElementById("10pctLimitMotivation").className = diff[0]; 
	
	document.getElementById("35pctTarifTotal").innerHTML = diff[4];
	document.getElementById("35pctTarifTotal").className = diff[0];
    document.getElementById("Mwh35pctTotalpris").className = diff[0]; 
	
	document.getElementById("35pctsamletpris").innerHTML = diff[5];
	document.getElementById("35pctsamletpris").className = diff[0];
    document.getElementById("35pctTotalPris").className = diff[0]; 

	document.getElementById("35pctTillaegFradrag").innerHTML = diff[3];
	document.getElementById("35pctTillaegFradrag").className = diff[0];
    document.getElementById("35pctMWhmotivation").className = diff[0]; 


// Vis Resultater efter beregning
	var divres = document.getElementById('resultater');
    divres.className='results--expanded';
//    divres.style.opacity=1;
    //højden på resultater plus højden på beregner
    var divber = document.getElementById('beregner');
    var berHeight = divber.clientHeight;
	var resHeight = divres.clientHeight;
    var totalHeight = resHeight+berHeight;
    document.getElementById('prisberegner').style.height = ""+totalHeight+"px";
 //   console.log(totalHeight);
    
}
// Skjul resultater

function hideResults()
{
    var divres = document.getElementById('resultater');
//    divres.opacity=0;
  divres.className='results';
}

//  Vis formularen ved side load

function showForm() {
	var divber = document.getElementById('beregner');
//    var divres = document.getElementById('resultater');
    var clientHeight = divber.clientHeight;
	document.getElementById('prisberegner').style.height = ""+clientHeight+"px";
//    console.log(clientHeight);
//    divber.style.opacity=1;
//    divres.style.opacity=0;

    //	document.getElementById('prisberegner').style.opacity = 1;
//  divobj.style.display = 'none';
//	document.getElementById('resultater').style.opacity = 0;
//    divobj.height = clientHeight;
    
//-----get pris----------------        
    var Pris = 705;
	var localePris = Pris.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
	document.getElementById("MWhpris").innerHTML = localePris; 
}

function resetForm()
{     var divres = document.getElementById('resultater');
//    divres.opacity=0;
  divres.className='results';
	document.getElementById('beregner').reset();
    //this.form.reset;
    
	}
	
window.onload = showForm;