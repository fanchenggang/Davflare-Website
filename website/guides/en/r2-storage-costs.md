# Cloudflare R2 pricing calculator for 100 GB and 1 TB

Estimate storage and request charges after the free tier. With requests inside the allowance, 100 GB costs $1.67 a month at the new Standard rate and 1 TB costs $18.32.

## How to enter usage

Enter monthly totals for all buckets on the account before deducting free usage. Use the average of daily storage peaks. Holding 8 GB and 4 GB in two buckets for a full month gives 12 GB-month. Enter actual request counts. LIST and PUT count toward A, GET and HEAD toward B.

[Compare R2 and S3 costs](../r2-vs-s3/)

## Free tier and rounding

Standard includes 10 GB-month, 1 million A and 10 million B requests monthly. Round up to whole GB-months and whole millions before applying allowances. With 1,000,001 writes you pay for one million after the allowance.

Per million A / B, Standard costs $4.50 / $0.36 and Infrequent Access costs $9 / $0.90 plus $0.01 per GB retrieved. Internet egress is free. For a rate change within a month or a contract, check your bill.

[Official R2 pricing](https://developers.cloudflare.com/r2/pricing/) · 2027-01-01

## Set a drive limit

Open **Settings → Storage capacity** and set a maximum. Leave room for other buckets and uploads in progress. Writes that increase usage past the limit will fail while reads remain available. This setting cannot cap requests, Workers charges or writes made outside Davflare.

## Find space after deletion

Trash, thumbnails, hosted images, published copies and pending uploads count toward usage. Check for files you need to recover before emptying trash. If counters still look wrong, stop all uploads and review incomplete transfers before recounting.

[Obsidian sync costs and options](../obsidian-sync-options/#step-3)

## How much does a 1 TB backup cost?

Select **1 TB backup** for 1,000 GB held all month, 100,000 writes and 1 million reads. If the full Standard allowance is available, only 990 GB are billable. At $0.0185 per GB-month that comes to **$18.32**. At the previous $0.015 rate it is **$14.85**.

Now switch to Infrequent Access. With 20 GB retrieved, storage costs $10, requests $9.90 and retrieval $0.20. The **$20.10** total exceeds Standard for this workload. Try fewer reads or a full restore and compare again.
