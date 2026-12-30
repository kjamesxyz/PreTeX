var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "stats-notes-1-1",
  "level": "1",
  "url": "stats-notes-1-1.html",
  "type": "Section",
  "number": "1.1",
  "title": "Setting up Google Colab",
  "body": " Setting up Google Colab    Students will be able to...    Run create and run a jupyter notebook in Google Colab.     Getting Started  Steps for setting up Colab   Navigate to .    If you have a Google account already, sign in. Otherwise, you will need to make one.    Select the New notebook button at the top of the screen.    Rename the file by clicking its name at the top-left corner of the screen (it will default to UntitledX.ipynb ) to .LastName_441_learning_python.ipynb .    Create a code block that prints Hellow World! .    Add a text block above this code that explains what your code block does.      "
},
{
  "id": "stats-notes-1-1-2",
  "level": "2",
  "url": "stats-notes-1-1.html#stats-notes-1-1-2",
  "type": "Objectives",
  "number": "1.1",
  "title": "",
  "body": "  Students will be able to...    Run create and run a jupyter notebook in Google Colab.   "
},
{
  "id": "num-notes-1-2",
  "level": "1",
  "url": "num-notes-1-2.html",
  "type": "Section",
  "number": "1.2",
  "title": "Basics of Python",
  "body": " Basics of Python    Students will be able to...    Instantiate variables.  Understand Python's basic data types.  Perform basic math operations in Python.  Form and edit lists in Python.  Form and edit dictionaries in Python.  Construct If, For, and While loops in Python.  Build functions in Python.  Identify roundoff errors in Python.      When we want our program to remember a particular quantity, we create a variable : a name that refers to that value.      Every variable has a data type associated to it. In Python, there are 4 basic data types:    Int: Integer values     Float: Real numbers. The name comes from the fact they are represented in floating-point arithmetic , which we will learn more about alter.     Boolean: Truth value     String: A word\/phrase. The name comes from the fact they are represented as a string of characters.       In Python, we can perform basic mathematical operations with various characters.   We can add with +     We can subtract with -     We can multiply with *     We can divide with \/     We can exponentiate with ^        Sometimes we want to store multiple items and reference them as a single object. There are 3 primary ways we can do this in base Python.    Tuples: An ordered immutable list of objects.     List: An ordered, mutable list of objects.     Dictionary: A defined mapping between a set of keys to a set of values .        Logic Loops  There are 3 primary logic loops in Python.    If loops dispatch your program to different tasks based on a condition. The syntax is   if condition: # If the condition is met, this code will execute. elif other_condition: # If the other_condition is met, this code will execute. else: # If none of the conditions above are met, this code will execute.      For loops repeat their body for each specified condition. The syntax is   for condition: # Do this.      While loops repeat until their specified condition is met. The syntax is   while condition: # Do this.         In Python, a function is a resuable block of code that performs a pre-defined task when it is called. It may accept arguments from the user and it may return information. The syntax is   # This function requires the user to pass in args def my_function(args): # Executes this code rtn = ... # Suppose we want to return the variable rtn return rtn     "
},
{
  "id": "num-notes-1-2-2",
  "level": "2",
  "url": "num-notes-1-2.html#num-notes-1-2-2",
  "type": "Objectives",
  "number": "1.2",
  "title": "",
  "body": "  Students will be able to...    Instantiate variables.  Understand Python's basic data types.  Perform basic math operations in Python.  Form and edit lists in Python.  Form and edit dictionaries in Python.  Construct If, For, and While loops in Python.  Build functions in Python.  Identify roundoff errors in Python.   "
},
{
  "id": "def-py-variable",
  "level": "2",
  "url": "num-notes-1-2.html#def-py-variable",
  "type": "Definition",
  "number": "1.2.1",
  "title": "",
  "body": "  When we want our program to remember a particular quantity, we create a variable : a name that refers to that value.   "
},
{
  "id": "def-data-type",
  "level": "2",
  "url": "num-notes-1-2.html#def-data-type",
  "type": "Definition",
  "number": "1.2.2",
  "title": "",
  "body": "  Every variable has a data type associated to it. In Python, there are 4 basic data types:    Int: Integer values     Float: Real numbers. The name comes from the fact they are represented in floating-point arithmetic , which we will learn more about alter.     Boolean: Truth value     String: A word\/phrase. The name comes from the fact they are represented as a string of characters.      "
},
{
  "id": "def-list",
  "level": "2",
  "url": "num-notes-1-2.html#def-list",
  "type": "Definition",
  "number": "1.2.3",
  "title": "",
  "body": "  Sometimes we want to store multiple items and reference them as a single object. There are 3 primary ways we can do this in base Python.    Tuples: An ordered immutable list of objects.     List: An ordered, mutable list of objects.     Dictionary: A defined mapping between a set of keys to a set of values .      "
},
{
  "id": "def-py-function",
  "level": "2",
  "url": "num-notes-1-2.html#def-py-function",
  "type": "Definition",
  "number": "1.2.4",
  "title": "",
  "body": "  In Python, a function is a resuable block of code that performs a pre-defined task when it is called. It may accept arguments from the user and it may return information. The syntax is   # This function requires the user to pass in args def my_function(args): # Executes this code rtn = ... # Suppose we want to return the variable rtn return rtn    "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
