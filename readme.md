6. Answer the following questions clearly:

1.What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

getElementById()
-returns null if the element doesn't exist
-returns an element with a specified value

getElementsByClassName()
-returns a collection of elements with a specified class name
-returns an HTML collection which is an array-like collection(list)

querySelector()
-returns the first element that matches css selector
-returns all matches



2.How do you create and insert a new element into the DOM?

// Create a new paragraph element

//Add content to the paragraph

//Get an existing element in the DOM

//Append the new paragraph to the existing element 



3.What is Event Bubbling and how does it work?

//
Event bubbling in JavaScript is a mechanism where an event triggered on an element in the Document Object Model (DOM) propagates upwards through its ancestors. 

How it works:

(a) Event Initiation

(b)Target Phase

(c)Bubbling Phase


4.What is Event Delegation in JavaScript? Why is it useful?
// 
Event Delegation in JavaScript is a pattern based upon the concept of Event Bubbling.

Usefulness:
(a)Improved Performance
(b)Simplified Code
(c)Handles Dynamic Content
(d)Reduced Memory Footprint
(e)Cleaner & maintainable code
(f)Less memory usage
(g)Easier event management

5.What is the difference between preventDefault() and stopPropagation() methods?
//
preventDefault()
-cancels the event if it is cancelable, meaning that the default action that belongs to the event will not occur

stopPropagation()
-prevents propagation of the same event from being called