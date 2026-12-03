import 'dotenv/config';
import mongoose,{Schema,model,models} from 'mongoose';
import argon2 from 'argon2';

const User=models.User||model('User',new Schema({
  name:{type:String,required:true},
  email:{type:String,unique:true,lowercase:true},
  phone:String,
  passwordHash:{type:String,required:true,select:false},
  role:{type:String,default:'student'},
  branchIds:[{type:Schema.Types.ObjectId,ref:'Branch'}],
  status:{type:String,default:'pending'}
},{timestamps:true}));

async function main(){
  const uri=process.env.MONGODB_URI;
  const email=process.env.OWNER_EMAIL?.trim().toLowerCase();
  const password=process.env.OWNER_PASSWORD;
  const name=process.env.OWNER_NAME?.trim();
  const phone=process.env.OWNER_PHONE?.trim();

  // No bootstrap values means normal service startup; do not block production.
  if(!email&&!password&&!name&&!phone){
    console.log('Owner bootstrap skipped: OWNER_* variables are not configured.');
    return;
  }
  if(!uri||!email||!password||password.length<16||!name||!phone){
    throw new Error('Owner bootstrap requires MONGODB_URI, OWNER_EMAIL, OWNER_PASSWORD (16+ chars), OWNER_NAME and OWNER_PHONE.');
  }

  await mongoose.connect(uri);
  const existing=await User.exists({email});
  if(existing){
    console.log('Owner bootstrap skipped: an account with that email already exists.');
    await mongoose.disconnect();
    return;
  }
  await User.create({
    name,email,phone,
    passwordHash:await argon2.hash(password,{type:argon2.argon2id}),
    role:'owner',branchIds:[],status:'active'
  });
  console.log('Owner account created by one-time startup bootstrap. Remove OWNER_* variables from Render after this deploy.');
  await mongoose.disconnect();
}

main().catch(async e=>{
  console.error(e.message);
  await mongoose.disconnect().catch(()=>{});
  process.exit(1);
});
