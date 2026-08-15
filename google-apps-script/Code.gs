const SHEET_NAME="Orders";
function doPost(e){
 try{
  const data=JSON.parse(e.postData.contents),sheet=getOrdersSheet_();
  sheet.appendRow([new Date(),data.orderId||"",data.name||"",data.phone||"",data.email||"",data.wilaya||"",data.city||"",data.address||"",data.deliveryType||"",data.quantity||"",data.cardPrice||"",data.deliveryFee||"",data.total||"",data.paymentMethod||"",data.status||"Pending",data.createdAt||""]);
  return json_({ok:true});
 }catch(error){return json_({ok:false,error:String(error)});}
}
function getOrdersSheet_(){
 const ss=SpreadsheetApp.getActiveSpreadsheet();let sheet=ss.getSheetByName(SHEET_NAME);
 if(!sheet){sheet=ss.insertSheet(SHEET_NAME);sheet.appendRow(["Date","Order ID","Name","Phone","Email","Wilaya","City","Address","Delivery Type","Quantity","Card Price","Delivery Fee","Total","Payment Method","Status","Created At"]);sheet.setFrozenRows(1);}
 return sheet;
}
function json_(data){return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);}