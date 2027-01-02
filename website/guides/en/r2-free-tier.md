# Cloudflare R2 free storage limit – is 10 GB enough?

The R2 Standard free tier includes 10 GB-month, 1 million Class A requests and 10 million Class B requests per month. See what fits and when charges start.

## Is 10 GB a hard limit?

You can store more than 10 GB. Cloudflare averages the **daily peak** across a 30-day billing period. If you store 8 GB for 20 days and 14 GB for 10 days, the average is exactly 10 GB-month. Storage still costs $0.

Add up Standard usage across all buckets in the account. Creating a second bucket gives you no extra allowance. Infrequent Access has no free tier.

## How many photos fit in the free tier?

Suppose a vault occupies 6 GB all month. That leaves 4,000 MB for about **1,000 photos at 4 MB each**. An empty account would fit about 2,500. These estimates use decimal units and exclude thumbnails, older copies and trash.

[Open the 6 GB example in the R2 pricing calculator](../r2-storage-costs/#r2=standard,6,30000,150000,0,4). Replace 4 MB with the average size of your own photos to see how many more will fit.

## Can I be charged below 10 GB?

Yes. Listing files and uploading objects (LIST and PUT) count toward Class A. Reading a file or checking its metadata (GET and HEAD) counts toward Class B. A sync client can make multiple requests per file.

Cloudflare rounds each class up to whole millions separately. Even with just 6 GB stored, **1,000,001 Class A requests cost $4.50** after the free million. With 10,000,001 Class B requests, the extra charge is $0.36. Free internet egress does not cover read requests.

[Check the first paid Class A request](../r2-storage-costs/#r2=standard,6,1000001,150000,0,4)

## How do I avoid surprise charges?

Check storage and both request counts for the account before importing a library. In Davflare, set **Settings → Storage capacity** below the space left after other buckets. Leave room for thumbnails and uploads in progress. This setting cannot limit requests or writes from other tools.

[Cloudflare R2 pricing and rounding rules](https://developers.cloudflare.com/r2/pricing/) · [Set up a personal R2 drive](../deploy-cloudflare-workers/)
