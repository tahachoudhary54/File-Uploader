import express from 'express';
import multer from 'multer';

const app = express();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {cb(null,"uploads")},
  filename: (req, file, cb) => {
    const filename = Date.now()+"-"+file.originalname;
    cb(null,filename) },
});

const fileFilter = (req,file,cb)=>{
  if(file.mimetype.startsWith("image")){
    cb(null,true)
  }
  else{
    cb(new Error('only'),false)
  }
}

const upload = multer({storage,fileFilter,limits:{fileSize:2*1024*1024} });



// app.post('/upload',upload.single("image"), (req, res) => {
//   res.send('File uploaded successfully');
// });
app.use("/upload",express.static("uploads"))


app.post('/upload',upload.array("image",5), (req, res) => {
  res.send('File uploaded successfully');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});