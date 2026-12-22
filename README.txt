Christiana Rakow portfolio: AWS S3 upload

1. Create an S3 bucket (e.g. christianarakow.com) and turn OFF "Block all public access".
2. Upload EVERYTHING in this folder, keeping the assets/ folder structure.
3. Bucket > Properties > Static website hosting > Enable.
   Index document: index.html
4. Bucket > Permissions > Bucket policy, paste (replace BUCKET-NAME):

{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicRead",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::BUCKET-NAME/*"
  }]
}

5. Open the "Bucket website endpoint" URL shown under Static website hosting.

Optional: put CloudFront in front of the bucket for HTTPS and a custom domain.

Files:
- index.html          forwards visitors to Home.dc.html
- Home / About / Silent-Hunter / Safe-Rides .dc.html   the pages
- SiteNav.dc.html     menu + contact pop-up (sends to Google Apps Script), loaded by every page
- support.js, spark.js, image-slot.js   scripts the pages need
- assets/             all images
