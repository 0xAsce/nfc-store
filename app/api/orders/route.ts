import {NextResponse} from "next/server";
import {CARD_PRICE,getDeliveryFee} from "@/lib/delivery";
export const runtime="nodejs";
type Input={name?:string;phone?:string;email?:string;wilaya?:string;city?:string;address?:string;quantity?:number;paymentMethod?:string};
function clean(v:unknown,max=300){return typeof v==="string"?v.trim().slice(0,max):"";}
export async function POST(request:Request){
 try{
  const body=await request.json() as Input;
  const name=clean(body.name,100),phone=clean(body.phone,40),email=clean(body.email,120),wilaya=clean(body.wilaya,80),city=clean(body.city,100),address=clean(body.address,300),quantity=Number(body.quantity);
  if(!name||!phone||!wilaya||!city||!address)return NextResponse.json({error:"Please complete all required fields."},{status:400});
  if(!Number.isInteger(quantity)||quantity<1||quantity>20)return NextResponse.json({error:"Invalid quantity."},{status:400});
  const deliveryFee=getDeliveryFee(wilaya); if(!deliveryFee)return NextResponse.json({error:"Invalid Wilaya."},{status:400});
  if(body.paymentMethod!=="Cash on Delivery")return NextResponse.json({error:"Invalid payment method."},{status:400});
  const total=CARD_PRICE*quantity+deliveryFee;const orderId=`ndc-${crypto.randomUUID().slice(0,8).toUpperCase()}`;
  console.log(
  "Google Sheets URL configured:",
  !!process.env.GOOGLE_SHEETS_WEBHOOK_URL
);
  const webhook=process.env.GOOGLE_SHEETS_WEBHOOK_URL;if(!webhook)return NextResponse.json({error:"Order system is not configured yet."},{status:500});
  const response=await fetch(webhook,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({orderId,name,phone,email,wilaya,city,address,quantity,cardPrice:CARD_PRICE,deliveryFee,total,paymentMethod:"Cash on Delivery",status:"Pending",createdAt:new Date().toISOString()}),cache:"no-store"});
  if(!response.ok)return NextResponse.json({error:"Could not save your order. Please try again."},{status:502});
  return NextResponse.json({ok:true,orderId,total});
 }catch{return NextResponse.json({error:"Invalid request."},{status:400});}
}