
link to Sean Vilela video
https://youtu.be/Ex3wMDIJ_5I

Link to Idayi video:
https://www.veed.io/view/e1dc2e49-0b61-480d-98af-997a476e4a14?source=VVP+New+Menu&panel=share

at startup, bin/www uses dotenv to load the local .env file, then calls the connection function in config/database.js. that file connects to mongo using process.env.MONGODB_URI. models/bookm.js defines the book schema and exports the book model. app.js mounts routes/books.js at /books. The book routes use the model to create, find, update, and delete records. The ejs views display the books and provide the forms used by these routes. the /books page uses Book.find() to list books. the add form submits to the post /books route, which saves a new book with book.save(). the edit routes use Book.findById() to load a book and save() to store changes. The delete route uses Book.findByIdAndDelete() to remove a book. the local .env file stores MONGODB_URI, the mongodb connection string. dotenv loads it into process.env.

note: set MONGODB_URI in the hosting provider's environment settings


render link: https://infr3120-fall26-project-k30h.onrender.com/

sources
dotenv documentation: https://www.npmjs.com/package/dotenv
how the dotenv package loads values from a local .env file into process.env. booknest uses this when bin/www starts so the database connection string can be read without placing it directly

nodejs environment variables: https://nodejs.org/api/environment_variables.html
environment variables and the .env file format supported by node.js. bookNest stores and reads the MONGODB_URI setting with this

MongoDB connection string formats:https://www.mongodb.com/docs/manual/reference/connection-string-formats/
explains the connection URIs. the MONGODB_URI value used by mongoose.connect() in config/database.js relates to this

dotenv documentation: https://www.npmjs.com/package/dotenv
how the dotenv package loads values from a local .env file into process.env

nodejs environment variables: https://nodejs.org/api/environment_variables.html
environment variables and the .env file format used by node.js

MongoDB connection string formats: https://www.mongodb.com/docs/manual/reference/connection-string-formats/
explains the connection URIs. the MONGODB_URI value used by mongoose.connect() in config/database.js relates to this

Mongoose SchemaTypes ObjectId: https://mongoosejs.com/docs/schematypes.html#ObjectId
explains the ObjectId type used in models/bookm.js to connect each book

Mongoose Model.find(): https://mongoosejs.com/docs/api/model.html#Model.find()
explains how find() retrieves documents from mongodb. used in routes/books.js to display only the books belonging to the logged in user

Mongoose Model.findOne(): https://mongoosejs.com/docs/api/model.html#Model.findOne()
explains how findOne() retrieves one matching document. used in the edit routes to find a book using its id and the logged in user's id

Mongoose Model.findOneAndDelete(): https://mongoosejs.com/docs/api/model.html#Model.findOneAndDelete()
explains how findOneAndDelete() finds and deletes a matching document. used in routes/books.js to delete books only if they belong to the logged in user

Mongoose Document save(): https://mongoosejs.com/docs/api/document.html#Document.prototype.save()
explains how save() stores new documents and saves changes to existing documents. used when adding and editing books

Mongoose mongoose.connect(): https://mongoosejs.com/docs/api/mongoose.html#Mongoose.prototype.connect()
explains how mongoose connects to mongodb. used in config/database.js to connect booknest to mongodb atlas

Express routerlevel middleware: https://expressjs.com/en/guide/using-middleware.html#router-level-middleware
explains router.use() and how middleware can be applied to routes. used in routes/books.js to make sure users are logged in before accessing book operations

expresssession documentation: https://expressjs.com/en/resources/middleware/session.html
explains how expresssession manages user sessions and allows the site to access session information through req.session

most of the rest are from the class slides

for authentication models/user.js defines the user schema and routes/users.js handles registration, login and logout. bcryptjs is used to hash passwords before storing them in mongodb and verify passwords when logging in. express-session stores the logged in user's information and the navigation bar changes depending on their login status. registration, login, logout and protected routes were tested locally. 

note: SESSION_SECRET and MONGODB_URI need to be set in the hosting provider's environment settings

sources:
INFR3120 lecture slides and course examples: used for express routing, mongoose models, ejs and the general application structure

bcryptjs: https://www.npmjs.com/package/bcryptjs
used for hashing and comparing passwords

express-session: https://expressjs.com/en/resources/middleware/session.html
used to manage user sessions