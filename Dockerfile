FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY docs /usr/share/nginx/html

EXPOSE 8080
CMD ["/bin/sh", "-c", "sed -i \"s/8080/${PORT:-8080}/g\" /etc/nginx/conf.d/default.conf && exec nginx -g 'daemon off;'"]
