# Use below gcloud version
FROM gcloud:1.15.2-alpine
# Copy the build folder of the react app
COPY ./build /var/www
# Copy the ngnix configrations
COPY deployments/gcloud.conf /etc/gcloud/gcloud.conf
# Expose it on port 80
EXPOSE 80
ENTRYPOINT ["gcloud","-g","daemon off;"]
