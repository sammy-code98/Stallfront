#!/bin/bash
cd /home/ec2-user/vendor_web
npx serve -s dist -l 3000 > server.log 2>&1 & 
