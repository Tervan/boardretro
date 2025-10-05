FROM node:14.16.0-alpine as backend
#Add a user To avoid the interactive questions by adduser: -D -g ''
RUN adduser -D -g '' yoda
#Run Container as nonroot
USER yoda

WORKDIR /usr/src/app
COPY . .
RUN npm install

CMD [ "npm", "run", "start"]
