// JavaScript Document 301126

//==============Opdater felter ved ændring============
function updFields(){
	var slutE8 = document.getElementById("E8slut").value;
	var startE8 = document.getElementById("E8start").value;
	var slutE9 = document.getElementById("E9slut").value;
	var startE9 = document.getElementById("E9start").value;
    var slutm3 = document.getElementById("m3slut").value;
    var stripslutm3 = slutm3.replace(/,/g, '.');
	var startm3 = document.getElementById("m3start").value;
    var stripstartm3 = startm3.replace(/,/g, '.');
	var slutMWh = document.getElementById("MWhslut").value;
    var stripslutMWh = slutMWh.replace(/,/g, '.');
	var startMWh = document.getElementById("MWhstart").value;
    var stripstartMWh = startMWh.replace(/,/g, '.');
    var diffE8 = slutE8-startE8;
    var diffE9 = slutE9-startE9;
    var diffm3 = stripslutm3-stripstartm3;
    var diffMWh = stripslutMWh-stripstartMWh;
    var rnddiffm3 = Math.round((diffm3)*100) /100;
    var commadiffm3 = rnddiffm3.toString().replace(/\./g, ',');
    var rnddiffMWh = Math.round((diffMWh)*1000) /1000;
    var commadiffMWh = rnddiffMWh.toString().replace(/\./g, ',');
  
    document.getElementById('E8diff').innerHTML = diffE8;
    document.getElementById('E9diff').innerHTML = diffE9;
    document.getElementById('m3diff').innerHTML = ""+commadiffm3+"&nbsp;m<sup>3</sup>";
    document.getElementById('MWh').innerHTML = ""+commadiffMWh+"&nbsp;MWh";
 
  

//==========================================================
    if (diffE8 < 0 || diffE9 < 0 || diffMWh < 0 || diffm3 < 0) {
        document.getElementById('errorMsg').style.display="table-row";
        document.getElementById('periode').className="resultaterbad";
        document.getElementById('submit').style.display="none";
        document.getElementById("beregner").onkeypress = function(e) {
    var key = e.charCode || e.keyCode || 0;     
    if (key == 13) {
      alert("Du kan ikke trykke Enter så længe der er en fejlmelding i formularen.");
      e.preventDefault();
    }
  } 
    } else {
        document.getElementById('errorMsg').style.display="none";
        document.getElementsByTagName('td').className="resultaterneutral";
        document.getElementById('submit').style.display="inline";
    }
   }
    



//=============================validering===================


function validate() {
var allAreFilled = true;
  document.getElementById("beregner").querySelectorAll("[required]").forEach(function(i) {
    if (!allAreFilled) return;
      //if (!allAreFilled) {mlRegn();}

    if (!i.value) allAreFilled = false;
  })
  if (!allAreFilled) {
    alert('Du skal udfylde alle 8 felter før du kan beregne.');
  }
   else {calculate();}
	
	return false;
}
// 1====Der skal være to/tre decimaler før beregning (men ikke flere) droppet, kun antal====
// 2validering også slut skal være >= start OBS =========



//===========================beregning======================

function calculate()
{
	
    var slutE8 = document.getElementById("E8slut").value;
	var startE8 = document.getElementById("E8start").value;
	var slutE9 = document.getElementById("E9slut").value;
	var startE9 = document.getElementById("E9start").value;
    var slutm3 = document.getElementById("m3slut").value;
    var stripslutm3 = slutm3.replace(/,/g, '.');
	var startm3 = document.getElementById("m3start").value;
    var stripstartm3 = startm3.replace(/,/g, '.');
	var slutMWh = document.getElementById("MWhslut").value;
    var stripslutMWh = slutMWh.replace(/,/g, '.');
	var startMWh = document.getElementById("MWhstart").value;
    var stripstartMWh = startMWh.replace(/,/g, '.');
    var diffE8 = slutE8-startE8;
    var diffE9 = slutE9-startE9;
    var diffm3 = stripslutm3-stripstartm3;
    var diffMWh = stripslutMWh-stripstartMWh;
    var rnddiffm3 = Math.round((diffm3)*100) /100;
    var commadiffm3 = rnddiffm3.toString().replace(/\./g, ',');
    var rnddiffMWh = Math.round((diffMWh)*1000) /1000;
    var commadiffMWh = rnddiffMWh.toString().replace(/\./g, ',');
  
//===========

//  gnsFrem = diffE8/diffm3, gnsRetur = diffE9/diffm3, 
	var gnsnFrem = diffE8/diffm3;
    var rndgnsnFrem = Math.round((gnsnFrem)*100) /100;
    var commagnsnFrem = rndgnsnFrem.toString().replace(/\./g, ',');
    document.getElementById('gnsFrem').innerHTML = ""+commagnsnFrem+"°C";
    var gnsnRetur = diffE9/diffm3;
    var rndgnsnRetur = Math.round((gnsnRetur)*100) /100;
    var commagnsnRetur = rndgnsnRetur.toString().replace(/\./g, ',');
    document.getElementById('gnsRetur').innerHTML = ""+commagnsnRetur+"°C";
    
var forventetRetur = gnsnFrem;
    if (forventetRetur >= 75) {forventetRetur = "Kan ikke beregnes ";}
    else if (forventetRetur >= 73 && forventetRetur < 75) {forventetRetur = 33;}
    else if (forventetRetur >= 69 && forventetRetur < 73) {forventetRetur = 34;}
    else if (forventetRetur >= 66 && forventetRetur < 69) {forventetRetur = 35;}
    else if (forventetRetur >= 62 && forventetRetur < 66) {forventetRetur = 36;}
    else if (forventetRetur >= 59 && forventetRetur < 62) {forventetRetur = 37;}  
    else if (forventetRetur >= 55 && forventetRetur < 59) {forventetRetur = 38;}
    else if (forventetRetur >= 52 && forventetRetur < 55) {forventetRetur = 39;}
    else if (forventetRetur >= 50 && forventetRetur < 52) {forventetRetur = 40;} 
    else if (forventetRetur < 50) {forventetRetur = "Kan ikke beregnes ";}  
    document.getElementById('forvRetur').innerHTML = ""+forventetRetur+"°C";
   //     document.getElementById('forventetreturtemp').innerHTML = ""+forventetRetur+"°C";
    
    var returnDiff = gnsnRetur-forventetRetur;  
    var rndreturnDiff = Math.round((returnDiff)*100) /100;
    var commareturnDiff = rndreturnDiff.toString().replace(/\./g, ',');
    document.getElementById('diffRetur').innerHTML = ""+commareturnDiff+"%";
    document.getElementById('returdifference').innerHTML = ""+commareturnDiff+"°C";
    if (returnDiff >= 0) {document.getElementById('MWhdiff2').innerHTML = "Tillæg"}
    else document.getElementById('MWhdiff2').innerHTML = "Fradrag";

    //============Motivationsberegner==============
// hent MWh-pris fra felt
	var getMWhpris = document.getElementById("MWhpris").innerHTML;
// erstat , med . bliver til en string
	var stripMWhpris = getMWhpris.replace(/,/g, '.').replace('\&nbsp\;kr\.', '');
	var MWhpris = Number(stripMWhpris);
// erklær tilbage til number til beregning
//	var max10pctMWhpris = MWhpris * 1.1;
//	var min10pctMWhpris = MWhpris * 0.9;
// mwh priser med hhv 10 og 35 pct
//	var max10pctMotAdd = MWhpris * 0.1;
//	var min10pctMotAdd = MWhpris * 0.1 * -1;
    var max35pctMWhpris = MWhpris * 1.35;
    var min35pctMWhpris = MWhpris * 0.65;
    var max35pctMotAdd = MWhpris * 0.35;
    var min35pctMotAdd = MWhpris * 0.35 * -1;
   
//  Fang antal MWh og normal pris
    var normalForbrugsPris = diffMWh * MWhpris;
    var localeNormalForbrugsPris = normalForbrugsPris.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
    document.getElementById('normalforbrugspris').innerHTML = ""+localeNormalForbrugsPris+"";
//  MWh-priser med 10 pcts begrænsning
//	var motAdd10pct = returnDiff * 0.01 * MWhpris;
//    if (motAdd10pct > max10pctMotAdd) {motAdd10pct = max10pctMotAdd;}
//	else if (motAdd10pct < min10pctMotAdd) {motAdd10pct = min10pctMotAdd;}
//	var localeMotAdd10pct = motAdd10pct.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
//	document.getElementById('10pctLimitMotivation').innerHTML = ""+localeMotAdd10pct+"";
//	var MWhInkl10pctMot = motAdd10pct + MWhpris;
//	if (MWhInkl10pctMot > max10pctMWhpris) {MWhInkl10pctMot = max10pctMWhpris;}
//	else if (MWhInkl10pctMot < min10pctMWhpris) {MWhInkl10pctMot = min10pctMWhpris;}
//	var localeMWhInkl10pctMot = MWhInkl10pctMot.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
//	document.getElementById('Mwh10pctTotalpris').innerHTML = ""+localeMWhInkl10pctMot+"";
    
//  Totalpriser med 10 pcts begrænsning    
//    var calcTotal10pctMWh = diffMWh * MWhInkl10pctMot;
//    var localeMWh10pctPris = calcTotal10pctMWh.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
//    document.getElementById("10pctTotalPris").innerHTML = ""+localeMWh10pctPris+"";

//  Motivationstariffen med 10 pcts begrænsning
//    var calcTotal10pctMot = diffMWh * motAdd10pct;
//    var localeTotal10pctMot = calcTotal10pctMot.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
//    document.getElementById('10pctMWhmotivation').innerHTML = ""+localeTotal10pctMot+"";
    
//  MWh-priser med 35 pcts begrænsning
	var motAdd35pct = returnDiff * 0.01 * MWhpris;
	if (motAdd35pct > max35pctMotAdd) {motAdd35pct = max35pctMotAdd;}
    else if (motAdd35pct < min35pctMotAdd) {motAdd35pct = min10pctMotAdd;}
    var localeMotAdd35pct = motAdd35pct.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
    document.getElementById('35pctLimitMotivation').innerHTML = ""+localeMotAdd35pct+"";
    var MWhInkl35pctMot = motAdd35pct + MWhpris;
    if (MWhInkl35pctMot > max35pctMWhpris) {MWhInkl35pctMot = max35pctMWhpris;}
    else if (MWhInkl35pctMot < min35pctMWhpris) {MWhInkl35pctMot = min35pctMWhpris;}
    var localeMWhInkl35pctMot = MWhInkl35pctMot.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'});
    document.getElementById("Mwh35pctTotalpris").innerHTML = ""+localeMWhInkl35pctMot+"";
    
//  Totalpriser med 35 pcts begrænsning
    var calcTotal35pctMWh = diffMWh * MWhInkl35pctMot;
    var localeMWh35pctPris = calcTotal35pctMWh.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
    document.getElementById('35pctTotalPris').innerHTML = ""+localeMWh35pctPris+"";

//  Motivationstariffen med 35 pcts begrænsning
    var calcTotal35pctMot = diffMWh * motAdd35pct;
    var localeTotal35pctMot = calcTotal35pctMot.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
    document.getElementById('35pctMWhmotivation').innerHTML = ""+localeTotal35pctMot+"";
	
//===========VIRKER HERTIL

    // positiv eller negativ er indlejret (nested) funktion
	// Hvis difference <=0 value = Fordyrelse og background = red
	function posNeg() {
   	var className;
	var tekst;
	var tarifprmwh;
	var valueDiff = returnDiff;
		if (valueDiff > 0) {
       	className = "resultaterbad";
		tekst = "Returtemperaturen er for høj. Dit anlæg spilder energi.";
		tarifprmwh = "Motivationstillæg pr. forbrugt MWh";
		samletperiode = "Fordyrelse i perioden";
		mwhmotivation = "MWh-pris inkl. motivationstillæg";
		totalperiodeinklmot = "Samlet forbrugspris inkl. motivationstillæg";
		}
	else if (valueDiff < 0) {
		className = "resultatergod";
		tekst = "Returtemperaturen er lavere end forventet. Dit anlæg udnytter energien tilfredsstillende.";
		tarifprmwh = "Motivationsfradrag pr. forbrugt MWh";
		samletperiode = "Besparelse i perioden";
		mwhmotivation = "MWh-pris med motivationsfradrag"
		totalperiodeinklmot = "Samlet forbrugspris med motivationsfradrag";
		}
     else {
        className = "resultaterneutral";
		tekst = "Returtemperaturen er som forventet. Der er plads til forbedringer, men du undgår tillæg.";
		tarifprmwh ="Intet motivationstillæg\/\-fradrag";
		samletperiode = "Intet motivationstillæg\/\-fradrag";
		mwhmotivation = "MWh-pris uændret"
		totalperiodeinklmot ="Samlet forbrugspris uændret";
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
    
    
// Vis div Resultater efter beregning=========HERFRA VIRKER DET===========
	var divres = document.getElementById('resultater');
    divres.className='results--expanded';
//højden på resultater plus højden på beregner
    var divber = document.getElementById('beregner');
    var berHeight = divber.clientHeight;
	var resHeight = divres.clientHeight;
    var totalHeight = resHeight+berHeight;
    document.getElementById('prisberegner').style.height = ""+totalHeight+"px";
    console.log(totalHeight);
    
}

function showForm() {
	var divber = document.getElementById('beregner');
    var clientHeight = divber.clientHeight;
	document.getElementById('prisberegner').style.height = ""+clientHeight+"px";
   
    var Pris = 705;
	var localePris = Pris.toLocaleString('da-DK', {style: 'currency', currency: 'DKK'})
	document.getElementById("MWhpris").innerHTML = localePris; 
     console.log(clientHeight);
}
// Skjul resultater

function hideResults()
{
    var divres = document.getElementById('resultater');
    divres.className='results';
}


function resetForm() {
    var divres = document.getElementById('resultater');
    divres.className='results';
	document.getElementById('beregner').reset();
	}
//  Vis formularen ved side load


	
//window.onload = showForm;