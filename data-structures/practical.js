/* Practical exam simulation for the Data Structures page.
 * «محاكاة امتحان العملي»: 5 random True/False questions from 5 different topics + 1 random
 * NetBeans code task, with grading, explanations, model answers, a self-check for the code,
 * attempt history (localStorage) and the full 229-question True/False bank for practice.
 * Self-contained: the question bank is embedded so the page works offline after loading. */
var PRACTICAL_TF = [
{"id":"foundations","title":"Foundations, operations and Big O","note":"Chapter 1: what a data structure is, the core operations, and complexity.","qs":[{"s":"A data structure is a way of storing and organizing data in memory so it can be accessed and modified efficiently.","a":true,"w":"That is the definition: structure is how the data is organized."},{"s":"A data structure is a programming language such as Java or C++.","a":false,"w":"A data structure is a way of organizing data, usable in any language."},{"s":"An algorithm is a complete, runnable program.","a":false,"w":"An algorithm is the logic of a solution, not a complete program."},{"s":"Big O describes an upper bound on how an algorithm time or space grows with input size.","a":true,"w":"Big O is the upper bound of the growth rate."},{"s":"An array is a linear data structure, while trees and graphs are non-linear.","a":true,"w":"Linear means sequential; trees branch hierarchically, while graphs allow general connections."},{"s":"In a linear data structure, elements are organized in a sequence rather than a branching structure.","a":true,"w":"An interior element can have a predecessor and a successor; the order is sequential."},{"s":"A static array can change its length during program execution.","a":false,"w":"A Java array has a fixed length once created; a new array can be allocated instead."},{"s":"An ArrayList is an example of a static data structure.","a":false,"w":"ArrayList grows and shrinks at runtime, so it is dynamic."},{"s":"An array is homogeneous, meaning all its elements have the same type.","a":true,"w":"Homogeneous means one element type throughout."},{"s":"A non-homogeneous structure can hold elements of different types, such as objects.","a":true,"w":"Different types together make it non-homogeneous."},{"s":"Traversing means visiting every element of a structure to perform an operation.","a":true,"w":"Traversal visits each element once."},{"s":"Binary search works on an unsorted array.","a":false,"w":"Binary search needs sorted data; linear search does not."},{"s":"Deleting an element from the middle of an array costs O(n) because the later elements shift.","a":true,"w":"Shifting the rest of the elements is linear work."},{"s":"Calling System.gc() forces the JVM to destroy an object immediately.","a":false,"w":"It only suggests collection; the JVM decides when."},{"s":"Setting the last reachable reference to an object to null makes it eligible for garbage collection.","a":true,"w":"An object is eligible when it is no longer reachable; other live references can keep it reachable."},{"s":"If an outer loop runs n times and its inner loop runs n times for each outer iteration, the total work is O(n^2).","a":true,"w":"With constant work per inner iteration, there are n × n iterations."},{"s":"Space complexity measures the memory an operation uses.","a":true,"w":"Space complexity is about memory, not time."},{"s":"A record is a collection of related data items, such as a student with name, address and marks.","a":true,"w":"A record groups several data items about one entity."},{"s":"Inserting at an arbitrary index in a packed array is always O(1).","a":false,"w":"Worst-case insertion shifts O(n) elements, although appending with spare capacity is O(1)."},{"s":"The choice of data structure can strongly affect how efficient an algorithm is.","a":true,"w":"Structure and algorithm efficiency are linked."}]},
{"id":"arrays","title":"Arrays","note":"Chapter 2: memory layout, indexing, and the cost of each operation.","qs":[{"s":"In the conventional array memory model, the array slots occupy contiguous locations.","a":true,"w":"Contiguous layout enables offset-based indexing; Java does not expose raw memory addresses."},{"s":"In Java, an array variable holds a reference to the array object.","a":true,"w":"Unlike raw C-style pointers, Java array references do not expose the address of the first element."},{"s":"Array indices start at 1 in Java.","a":false,"w":"Java arrays start at index 0."},{"s":"new int[5] gives valid indices from 0 to 4.","a":true,"w":"Length 5 means indices 0 through 4."},{"s":"Reading numbers[5] from an array of size 5 returns the last element.","a":false,"w":"Index 5 is out of bounds and throws an exception."},{"s":"Arrays are cache-friendly because their elements sit next to each other in memory.","a":true,"w":"Contiguous memory improves CPU cache use."},{"s":"A Java array can grow by itself when it becomes full.","a":false,"w":"The size is fixed; you create a new array and copy."},{"s":"To insert another element into a full fixed-size Java array while retaining every stored element, a larger array must be allocated and the elements copied.","a":true,"w":"Java arrays cannot resize in place."},{"s":"Deleting from an array shifts the following elements one place left.","a":true,"w":"The gap must be closed by shifting."},{"s":"Accessing an element by index in an array is O(1).","a":true,"w":"Direct indexing needs no search."},{"s":"Linear search on an array is O(n) in the worst case.","a":true,"w":"It may scan every element."},{"s":"A Java array can declare a different element type for every index.","a":false,"w":"Every slot has the same declared component type, though a reference array can hold compatible subtypes."},{"s":"Declaring int[] scores = {90, 85, 78}; creates an array of length 3.","a":true,"w":"The initializer sets the length."},{"s":"The for-each loop is the best choice when you need the index of each element.","a":false,"w":"for-each gives the value only; use a for loop for the index."},{"s":"An array needs one large block of contiguous memory, which can fail to exist.","a":true,"w":"Contiguous allocation is a limitation of arrays."},{"s":"Updating an element by index in an array is O(1).","a":true,"w":"The index goes straight to the cell."}]},
{"id":"custom-array","title":"The Array class you build yourself","note":"Chapter 3: items and count, append, traverse, search, insert with resize, delete.","qs":[{"s":"In the Array class, items.length is the capacity and count is the number of stored elements.","a":true,"w":"Capacity and stored count are tracked separately."},{"s":"append() on a full array prints a message and adds nothing.","a":true,"w":"isFull is checked before writing."},{"s":"isFull() returns true when count equals items.length.","a":true,"w":"That is the exact test in the class."},{"s":"traverse() prints every slot of items, including unused zeros.","a":false,"w":"It prints only the first count elements."},{"s":"linearSearch() returns -1 when the target is not found.","a":true,"w":"The loop ends and -1 is returned."},{"s":"In the lecture version of the Array class, insertElement() creates a new array of length + 1 and copies the elements into it.","a":true,"w":"The lecture version resizes; the lab version instead shifts within existing capacity."},{"s":"After a successful insertElement() in the lecture version, items refers to the new array and count increases by one.","a":true,"w":"The lecture version replaces the array; the fixed-capacity lab version only shifts and increments count."},{"s":"In the lecture version, insertElement(1000, 3) on a full array of capacity 5 leaves the capacity at 5.","a":false,"w":"The lecture version resizes to capacity 6; the lab version would reject a full array."},{"s":"deleteAtIndex() shifts the elements left, clears the last slot to 0 and decrements count.","a":true,"w":"All three steps happen in the method."},{"s":"deleteAtIndex() also decreases the capacity of the array.","a":false,"w":"Capacity stays; only count drops."},{"s":"An insert index equal to count is valid and appends at the end.","a":true,"w":"Only index below 0 or above count is rejected."},{"s":"An insert index greater than count prints an invalid index message.","a":true,"w":"The range check catches it."},{"s":"isEmpty() returns true when count is 0.","a":true,"w":"Count zero means no stored elements."},{"s":"In the demo, a capacity-7 array that is already full prints a full message and refuses a further append.","a":true,"w":"The output shows the append being rejected."}]},
{"id":"arraylist","title":"ArrayList","note":"Chapter 4: constructors, the seven operations, resizing, and ArrayList against an array.","qs":[{"s":"ArrayList<int> list = new ArrayList<>(); compiles and works.","a":false,"w":"Generics need a wrapper type: ArrayList<Integer>."},{"s":"new ArrayList<>(10) creates a list with capacity 10 and size 0.","a":true,"w":"The constructor sets capacity, not size."},{"s":"get(index) on an ArrayList is O(1).","a":true,"w":"It reads the internal array directly."},{"s":"add(index, element) shifts the elements right, so it is O(n).","a":true,"w":"Making room means shifting."},{"s":"The Java ArrayList API guarantees that its capacity doubles when it becomes full.","a":false,"w":"No exact growth ratio is guaranteed; typical OpenJDK implementations grow by about 50% (subject to required capacity)."},{"s":"size() returns the number of elements, not the capacity.","a":true,"w":"Size counts elements; capacity is internal."},{"s":"For an ArrayList, list.remove(1) removes the element at index 1 when that index is valid.","a":true,"w":"The int overload removes by index. To remove Integer value 1, use remove(Integer.valueOf(1))."},{"s":"Calling remove with a String removes the first matching element.","a":true,"w":"An object argument removes by value."},{"s":"removeAll() keeps only the elements that appear in the other collection.","a":false,"w":"That is retainAll; removeAll deletes the matches."},{"s":"retainAll() acts as the intersection of the two collections.","a":true,"w":"It keeps only common elements."},{"s":"clear() removes all elements from the list.","a":true,"w":"The list becomes empty."},{"s":"Collections.sort(list) sorts the list in place in ascending order.","a":true,"w":"It modifies the original list."},{"s":"Collections.sort(list, Collections.reverseOrder()) sorts descending.","a":true,"w":"reverseOrder reverses the natural order."},{"s":"set(index, value) replaces an element without changing the size.","a":true,"w":"It updates in place."},{"s":"indexOf() returns -1 when the element is absent.","a":true,"w":"Not found is reported as -1."},{"s":"In typical OpenJDK ArrayList implementations, contains() checks whether indexOf() finds the element.","a":true,"w":"This is implementation behavior; the public contract is to check membership."},{"s":"addAll(other) appends every element of another collection.","a":true,"w":"That is how lists are merged."},{"s":"The ArrayList constructor that takes a Collection accepts a HashSet.","a":true,"w":"Any Collection implementation works."},{"s":"Removing an element from the front of an ArrayList is O(1).","a":false,"w":"Every later element shifts, so it is O(n)."},{"s":"ArrayList is a good choice for frequent insertions in the middle.","a":false,"w":"Shifting makes that O(n); a linked list is better."},{"s":"ArrayList stores its elements contiguously, which makes iteration cache-friendly.","a":true,"w":"Contiguous storage helps the cache."},{"s":"Printing an ArrayList with System.out.println shows its elements inside square brackets.","a":true,"w":"toString prints the bracketed list."}]},
{"id":"linkedlists","title":"Linked lists: singly, doubly, and the built-in class","note":"Chapter 5: nodes and references, add, display, search, delete, and when to use a list.","qs":[{"s":"Each node of a singly linked list holds data and a reference to the next node.","a":true,"w":"Data plus one next reference."},{"s":"The last node of a singly linked list has next equal to null.","a":true,"w":"null marks the end of the list."},{"s":"When a singly linked list is empty, head and tail are both null.","a":true,"w":"No node means both references are null."},{"s":"In a singly linked list you can traverse from the last node back to the first.","a":false,"w":"A singly linked list links one way only."},{"s":"next in Java is a pointer, the same as in C++.","a":false,"w":"It is an object reference, not a pointer."},{"s":"add() on an empty list makes the new node both head and tail.","a":true,"w":"The first node is both ends."},{"s":"add() links the old tail to the new node and then moves tail to it.","a":true,"w":"Link, then advance tail."},{"s":"In the course implementation, display() on a singly linked list ends by printing null.","a":true,"w":"The course display method prints null to show the end."},{"s":"In the course implementation without a stored size counter, size() on a singly linked list is O(n).","a":true,"w":"It traverses all nodes to count them; storing a counter can provide O(1) size."},{"s":"Deleting the head node sets the new head and, if the list is now empty, sets tail to null.","a":true,"w":"The one-node case must clear tail too."},{"s":"Deleting the tail node of a singly linked list needs the node before it.","a":true,"w":"That node next must become null."},{"s":"Access by an arbitrary index in a linked list is always O(1).","a":false,"w":"In general you must traverse nodes, which can take O(n)."},{"s":"Adding at the front of a linked list is O(1).","a":true,"w":"Only references change."},{"s":"A linked list uses extra memory for a reference in every node.","a":true,"w":"Reference overhead is a listed drawback."},{"s":"Java has a built-in singly linked list class.","a":false,"w":"java.util.LinkedList is doubly linked."},{"s":"java.util.LinkedList implements both the List interface and the Deque interface.","a":true,"w":"That is why it also works as a queue."},{"s":"A LinkedList keeps insertion order and allows duplicate elements.","a":true,"w":"It is an ordered list that allows repeats."},{"s":"A doubly linked node stores next and prev references.","a":true,"w":"One reference in each direction."},{"s":"Deleting the head of a doubly linked list sets the new head's prev to null if a node remains.","a":true,"w":"The new head must not point back; if the list becomes empty, both head and tail are null."},{"s":"Deleting a middle node of a doubly linked list updates current.prev.next and current.next.prev.","a":true,"w":"Both directions must be relinked."},{"s":"displayBackward() starts at tail and follows prev.","a":true,"w":"Backward means tail to head."},{"s":"A doubly linked list uses more memory than a singly linked list.","a":true,"w":"Two pointers per node instead of one."},{"s":"Deleting the only node of a doubly linked list leaves head and tail null.","a":true,"w":"The list becomes empty."},{"s":"list.addFirst() and list.addLast() exist on java.util.LinkedList.","a":true,"w":"Both are standard LinkedList methods."},{"s":"A linked list wastes space through over-allocation when it grows.","a":false,"w":"It allocates node by node; ArrayList over-allocates."}]},
{"id":"stack","title":"Stack","note":"Chapter 4 of the notes: LIFO, the array stack, the linked stack, and Java Stack.","qs":[{"s":"A stack follows LIFO: the last element pushed is the first one popped.","a":true,"w":"Last in, first out."},{"s":"In a stack, insertion and deletion both happen at the top.","a":true,"w":"One end only, the top."},{"s":"In an array-based stack, top = -1 means the stack is empty.","a":true,"w":"Index 0 is valid, so -1 means nothing."},{"s":"push uses stack[++top] = item, which increments top before storing.","a":true,"w":"The increment happens first."},{"s":"pop returns stack[top--] and then moves top down.","a":true,"w":"Read, then decrement."},{"s":"isFull() is true when top equals capacity - 1.","a":true,"w":"The last index means full."},{"s":"Popping an empty array stack prints Stack Underflow and returns -1.","a":true,"w":"The custom pop guards against underflow."},{"s":"peek() removes the top element.","a":false,"w":"peek only reads the top."},{"s":"display() on a stack prints from top to bottom.","a":true,"w":"The loop runs from top down to 0."},{"s":"Push, pop, peek and isEmpty are O(1) in a fixed-capacity array stack or a linked stack.","a":true,"w":"These core operations affect only the top; traversing or displaying the whole stack takes O(n)."},{"s":"Java built-in Stack throws EmptyStackException when popped while empty.","a":true,"w":"That is the Stack exception."},{"s":"Java's built-in Stack grows automatically and has no fixed-capacity overflow condition.","a":true,"w":"It is resizable, although memory limits can still cause allocation failure."},{"s":"A linked stack pushes a new node at the head.","a":true,"w":"The head acts as the top."},{"s":"The browser Back button is a real use of a stack.","a":true,"w":"Pages are pushed and popped."},{"s":"Unbounded recursion can cause a StackOverflowError because the call stack fills.","a":true,"w":"Recursive calls consume call-stack space until its limit is reached."},{"s":"Checking balanced brackets uses a stack.","a":true,"w":"Openers are pushed and matched on pop."},{"s":"A stack is a good structure for reversing data.","a":true,"w":"LIFO reverses the order."},{"s":"In an array stack with capacity 5, a sixth push prints Stack Overflow and adds nothing.","a":true,"w":"isFull stops the push."},{"s":"A stack lets you remove an element from the middle directly.","a":false,"w":"Only the top is accessible."}]},
{"id":"queue-array","title":"Queue built on an array, including the circular queue","note":"Chapter 5: front and rear, modulo wrap-around, false overflow, and the ArrayQueue code.","qs":[{"s":"A queue follows FIFO: the first element added is the first removed.","a":true,"w":"First in, first out."},{"s":"Elements enter a queue at the rear and leave from the front.","a":true,"w":"Insert at rear, delete at front."},{"s":"In the ArrayQueue constructor, front is 0 and rear is -1.","a":true,"w":"Rear starts before the array."},{"s":"enqueue() moves rear with rear = (rear + 1) % capacity.","a":true,"w":"Modulo wraps rear around."},{"s":"dequeue() moves front with front = (front + 1) % capacity.","a":true,"w":"Modulo wraps front too."},{"s":"isFull() returns true when count equals capacity.","a":true,"w":"Count against capacity is the test."},{"s":"Dequeue on an empty queue prints Queue Underflow and returns -1.","a":true,"w":"The custom dequeue guards against underflow."},{"s":"peek() returns queue[front] without removing it.","a":true,"w":"peek only reads the front."},{"s":"display() walks count steps, moving with modulo arithmetic.","a":true,"w":"Count steps with wrap-around covers the queue."},{"s":"Dequeue physically deletes the removed value from the array.","a":false,"w":"The value stays; front moves past it."},{"s":"A linear array queue can report overflow while empty slots remain at the beginning.","a":true,"w":"That is false overflow."},{"s":"A circular queue reuses the freed slots at the start of the array.","a":true,"w":"Wrap-around reuses them."},{"s":"A circular queue removes the fixed-capacity limitation.","a":false,"w":"Capacity is still fixed; only the space is reused."},{"s":"With capacity 5, front 3, rear 4 and count 2, enqueue(60) stores 60 at index 0.","a":true,"w":"Rear wraps to 0."},{"s":"With front 1, rear 2 and count 2, dequeue returns the element at index 1.","a":true,"w":"The front index holds the next element out."},{"s":"count alone tells you the queue size, even after the pointers wrap.","a":true,"w":"Count is independent of the indices."},{"s":"Enqueue, dequeue, peek and isEmpty in the fixed-capacity circular array implementation are O(1).","a":true,"w":"These core operations do not loop; searching or displaying can take O(n)."},{"s":"A queue allows random access to its middle element.","a":false,"w":"Only the front is accessible."},{"s":"Searching for a value in a queue is O(n).","a":true,"w":"You must traverse it item by item."},{"s":"A standard queue lets an urgent item jump ahead of earlier arrivals.","a":false,"w":"A standard queue has no priority."},{"s":"The array queue needs modulo because rear would otherwise run off the end of the array.","a":true,"w":"Modulo brings it back to index 0."}]},
{"id":"queue-linked","title":"Queue built on a linked list","note":"Chapter 5.8: front and rear references, enqueue at the rear, dequeue at the front.","qs":[{"s":"A linked queue has no capacity variable and no isFull() method.","a":true,"w":"A linked list is full only when memory runs out."},{"s":"enqueue() in a linked queue adds the new node at the rear.","a":true,"w":"New arrivals join the back."},{"s":"dequeue() in a linked queue removes the node at the front.","a":true,"w":"Serving happens at the front."},{"s":"When the last element is removed, front and rear both become null.","a":true,"w":"The queue is empty again."},{"s":"enqueue() in a linked queue is O(1) because it changes only two references.","a":true,"w":"No loop is needed."},{"s":"front == null means the linked queue is empty.","a":true,"w":"No front node means nothing queued."},{"s":"A linked queue can grow until memory runs out.","a":true,"w":"Storage is dynamic."},{"s":"The removed front node must be deleted by the programmer with free().","a":false,"w":"It becomes garbage and the JVM collects it."},{"s":"display() on a linked queue follows next from front until null.","a":true,"w":"Front to rear along the links."},{"s":"A linked queue stores its elements in one contiguous block of memory.","a":false,"w":"Nodes are scattered and linked."},{"s":"peek() on a linked queue returns front.data.","a":true,"w":"The front node holds the next value."},{"s":"A linked queue needs a count field to report its size in O(1).","a":true,"w":"Without count, size would need a traversal."}]},
{"id":"queue-java","title":"Java Queue interface: ArrayDeque and LinkedList","note":"Chapter 5.7 and 5.9: the two method families, polymorphism, and the queue against the stack.","qs":[{"s":"Queue is an interface, so new Queue<>() does not compile.","a":true,"w":"An interface cannot be instantiated."},{"s":"ArrayDeque and LinkedList both implement the Queue interface.","a":true,"w":"They are the two concrete classes named."},{"s":"Queue<Integer> q = new LinkedList<>(); is valid and uses polymorphism.","a":true,"w":"A Queue reference to a LinkedList object."},{"s":"When a capacity-restricted queue cannot accept an element because it is full, offer() returns false while add() throws IllegalStateException.","a":true,"w":"The two method families differ in how they report failure caused by capacity."},{"s":"poll() returns null on an empty queue, while remove() throws NoSuchElementException.","a":true,"w":"The safe and the throwing versions."},{"s":"peek() returns null on an empty queue, while element() throws NoSuchElementException.","a":true,"w":"peek is the safe examine method."},{"s":"Printing a FIFO queue backed by ArrayDeque or LinkedList shows its elements from rear to front.","a":false,"w":"For these implementations, iteration shows front to rear."},{"s":"ArrayDeque uses a resizable circular array internally.","a":true,"w":"The implementation wraps indices; the exact arithmetic is not part of the public API."},{"s":"ArrayDeque stores each element in its own node object.","a":false,"w":"LinkedList uses nodes; ArrayDeque uses an array."},{"s":"A LinkedList used as a queue uses more memory than an ArrayDeque.","a":true,"w":"Nodes and references cost extra."},{"s":"ArrayDeque supports amortized O(1) insertion/removal at both ends, and LinkedList supports O(1) insertion/removal at both ends.","a":true,"w":"ArrayDeque may occasionally resize; LinkedList updates references at either end."},{"s":"The Queue interface extends Collection.","a":true,"w":"Queue is a Collection subtype."},{"s":"A standard FIFO queue serves items in insertion order.","a":true,"w":"FIFO is first in, first out; priority queues use a different ordering."},{"s":"Printer spooling and call-centre routing are real uses of a queue.","a":true,"w":"Both serve arrivals in order."},{"s":"In a queue you can jump straight to the middle element to change it.","a":false,"w":"There is no random access."},{"s":"poll() on an empty queue throws EmptyStackException.","a":false,"w":"poll returns null; Stack throws EmptyStackException."}]},
{"id":"set","title":"Hashing and Set: HashSet, LinkedHashSet, TreeSet","note":"Chapter 6, part I: hashCode and equals, collisions, order, nulls, and the bulk methods.","qs":[{"s":"A Set cannot contain duplicate elements.","a":true,"w":"Adding a duplicate is ignored."},{"s":"A Set provides get(index) like a List.","a":false,"w":"Sets have no positional access."},{"s":"HashSet guarantees the order in which elements were added.","a":false,"w":"HashSet makes no iteration-order guarantee; use LinkedHashSet for insertion order."},{"s":"HashSet order depends on hash codes and can change when the set resizes.","a":true,"w":"Resizing can move elements between buckets."},{"s":"LinkedHashSet keeps the insertion order.","a":true,"w":"A linked list runs through the elements."},{"s":"TreeSet keeps its elements sorted.","a":true,"w":"It compares to place each element."},{"s":"Adding null to a TreeSet using natural ordering works and sorts it first.","a":false,"w":"Natural ordering rejects null; a custom comparator can explicitly support null."},{"s":"A HashSet can hold one null element.","a":true,"w":"One null, then duplicates are ignored."},{"s":"Adding null twice to a HashSet stores two nulls.","a":false,"w":"Duplicates are ignored."},{"s":"HashSet uses hashCode() and equals().","a":true,"w":"Hash to find, equals to confirm."},{"s":"TreeSet uses compareTo or a Comparator instead of hashing.","a":true,"w":"It sorts by comparison."},{"s":"hashCode() decides where to look and equals() confirms the exact match.","a":true,"w":"That division of work is the point."},{"s":"A collision happens when two items have the same hash code but are not equal.","a":true,"w":"Same bucket, different items."},{"s":"A collision means the two items are equal.","a":false,"w":"Colliding items can be completely different."},{"s":"HashSet add is O(1) on average, while TreeSet add is O(log n).","a":true,"w":"Hashing versus tree walking."},{"s":"LinkedHashSet is a subclass of HashSet.","a":true,"w":"It inherits the hash table."},{"s":"LinkedHashSet costs extra memory for its linked list.","a":true,"w":"That is why HashSet is slightly faster."},{"s":"retainAll() keeps only the common elements.","a":true,"w":"It is the intersection."},{"s":"removeAll() removes the elements found in the other collection.","a":true,"w":"It is the difference."},{"s":"addAll() gives the union of two sets.","a":true,"w":"Everything from both, no duplicates."},{"s":"After removeAll(set2), calling retainAll(set2) can leave the set empty.","a":true,"w":"Nothing is common any more."},{"s":"Elements in a TreeSet must be mutually comparable, either by natural ordering or through its comparator.","a":true,"w":"A comparator can order elements that do not implement Comparable."},{"s":"Set is a subinterface of Collection.","a":true,"w":"Set inherits the Collection methods."},{"s":"contains() on a HashSet is O(1) on average.","a":true,"w":"It jumps to the bucket."},{"s":"Iterating a HashSet prints the elements in insertion order.","a":false,"w":"That is LinkedHashSet."},{"s":"size() counts distinct elements, so adding a duplicate does not change it.","a":true,"w":"Duplicates are not stored."},{"s":"TreeSet prints Strings alphabetically even if they were added out of order.","a":true,"w":"Sorting is automatic."},{"s":"If order does not matter, HashSet is faster and lighter than LinkedHashSet.","a":true,"w":"No list to maintain."},{"s":"A Set is the right structure for a guest list where each name appears once.","a":true,"w":"Uniqueness is the rule."},{"s":"TreeSet is slower than HashSet because it compares elements to stay sorted.","a":true,"w":"O(log n) instead of O(1)."}]},
{"id":"map","title":"Map: HashMap, LinkedHashMap, TreeMap","note":"Chapter 7: keys and values, put and get, capacity and load factor, order, and traversal.","qs":[{"s":"A Map stores key-value pairs.","a":true,"w":"Each entry is a key with its value."},{"s":"Map keys are unique but values may repeat.","a":true,"w":"Two keys can share a value."},{"s":"A Map is a subtype of Collection.","a":false,"w":"Map is a separate interface."},{"s":"Map<Integer, String> m = new HashMap<>(); is correct.","a":true,"w":"Wrapper type for the key, class for the value."},{"s":"put() returns the previous value for that key, or null if there was none.","a":true,"w":"That is the documented return."},{"s":"Putting an existing key replaces its value.","a":true,"w":"Keys cannot duplicate."},{"s":"get() returns null when the key is absent.","a":true,"w":"Absent keys give null."},{"s":"If get() returns null, the key is definitely missing.","a":false,"w":"The key may map to null; use containsKey."},{"s":"containsKey() checks existence regardless of the value.","a":true,"w":"That is why it is the reliable check."},{"s":"containsValue() usually costs O(n).","a":true,"w":"It may examine every value."},{"s":"remove(key) returns the value that was removed, or null.","a":true,"w":"The removed value comes back."},{"s":"remove(key, value) removes the entry only when both match.","a":true,"w":"A mismatch changes nothing."},{"s":"entrySet() directly provides both keys and values when traversing a map.","a":true,"w":"Each Map.Entry exposes the key and value without a separate map lookup."},{"s":"keySet() returns a Set of the keys.","a":true,"w":"The key view is a Set."},{"s":"values() returns a Collection that can contain duplicates.","a":true,"w":"Values are not unique."},{"s":"A HashMap default initial capacity is 16 and its default load factor is 0.75.","a":true,"w":"Those are the defaults."},{"s":"For a default HashMap with a 16-bucket table, the usual threshold for growing due to load factor is 12 entries.","a":true,"w":"16 × 0.75 = 12; internal resizing details and collisions can also affect growth."},{"s":"When a HashMap resizes, its bucket array typically doubles.","a":true,"w":"16 buckets become 32."},{"s":"LinkedHashMap keeps insertion order.","a":true,"w":"A linked list remembers the order."},{"s":"A LinkedHashMap built with access order moves a re-read entry to the end.","a":true,"w":"That is how an LRU cache works."},{"s":"TreeMap sorts its entries by key.","a":true,"w":"Keys are kept in sorted order."},{"s":"A TreeMap using natural ordering accepts a null key.","a":false,"w":"Natural ordering rejects null keys; a custom comparator may explicitly support them."},{"s":"TreeMap allows null values.","a":true,"w":"Only the key is restricted."},{"s":"HashMap allows one null key.","a":true,"w":"It goes to bucket 0."},{"s":"TreeMap put and get are O(log n).","a":true,"w":"Tree walking costs log n."},{"s":"HashMap put and get are O(1) on average.","a":true,"w":"Hashing gives constant time."},{"s":"TreeMap supports a constructor with initial capacity and load factor.","a":false,"w":"It is a red-black tree, not a hash table."},{"s":"Calling values().remove(x) removes only the first matching value.","a":true,"w":"The notes call that out."},{"s":"A Map can be looped with a numeric for loop over indices.","a":false,"w":"Use keySet, values or entrySet."},{"s":"A Map is a natural fit for student ID to student name.","a":true,"w":"A unique key maps to a value."},{"s":"putAll() copies all mappings from another map.","a":true,"w":"Existing keys are updated."},{"s":"clear() removes every entry from the map.","a":true,"w":"The map becomes empty."},{"s":"A Map cannot contain duplicate keys, but it can contain duplicate values.","a":true,"w":"Uniqueness applies to keys only."},{"s":"Printing a HashMap guarantees that its entries are sorted by key.","a":false,"w":"HashMap makes no iteration-order guarantee; TreeMap sorts by key."}]}
];

(function () {
  'use strict';
  var root = document.getElementById('pracExam');
  if (!root) return;

  var STORE_KEY = 'studyPractical:data-structures';
  var TF = window.PRACTICAL_TF || [];
  var SHORT = {
    foundations: 'Foundations', arrays: 'Arrays', 'custom-array': 'Array class', arraylist: 'ArrayList',
    linkedlists: 'Linked list', stack: 'Stack', 'queue-array': 'ArrayQueue', 'queue-linked': 'LinkedQueue',
    'queue-java': 'Java Queue', set: 'Set', map: 'Map'
  };

  /* ---------- NetBeans code tasks (random one per exam) ---------- */
  var TASKS = [
    {
      id: 'array-append-traverse', topic: 'Array class', title: 'append() and traverse()',
      task: 'For the <code>Array</code> class (fields <code>int[] items</code>, <code>int count</code>), write <code>append(int item)</code> and <code>traverse()</code>. <code>append</code> must refuse to add when the array is full; <code>traverse</code> prints the stored items separated by spaces.',
      arTask: "اكتبي الدالتين append وtraverse للكلاس Array. الإضافة ترفض المصفوفة الممتلئة، والطباعة تعرض العناصر المخزنة.",
      ar: 'اكتبي append و traverse للـ Array class: append ترفض لو الـ array مليانة، و traverse تطبع العناصر من 0 لحد count − 1.',
      req: [
        '<code>append</code>: check <code>isFull()</code> first, print a message and return.',
        'Store the item at <code>items[count]</code>, then increment <code>count</code>.',
        '<code>traverse</code>: loop from <code>0</code> to <code>count - 1</code> (not <code>items.length</code>).'
      ],
      code: `public void append(int item) {
    if (isFull()) {
        System.out.println("Array is Full - cannot append " + item);
        return;
    }
    items[count] = item;
    count++;
}

public void traverse() {
    if (isEmpty()) {
        System.out.println("Array is empty");
        return;
    }
    for (int i = 0; i < count; i++)
        System.out.print(items[i] + " ");
    System.out.println();
}`,
      note: 'Check <code>isFull()</code> before writing, then put the value in the first free slot and increase <code>count</code>. In <code>traverse</code> the loop stops at <code>count</code>, so the empty slots are never printed.',
      arNote: 'اتأكدي من isFull قبل الكتابة، وبعدين حطّي القيمة في أول خانة فاضية وزوّدي count. في traverse اللف بيقف عند count مش length.'
    },
    {
      id: 'array-insert', topic: 'Array class', title: 'insertElement(int value, int index) — lab version',
      task: 'Write <code>insertElement(int value, int index)</code> for the <code>Array</code> class. Use the fixed-capacity lab version: insert the value at the given index, shift later elements one step right, and reject an invalid index or a full array.',
      arTask: "اكتبي insertElement بنسخة السكشن ثابتة السعة لإدراج عنصر عند index محدد، مع رفض الموضع غير الصحيح أو المصفوفة الممتلئة.",
      ar: 'اكتبي insertElement(value, index): تتأكد إن الـ index صح والـ array مش مليانة، تزحزح العناصر يمين من الآخر، وبعدين تحط القيمة وتزيد count.',
      req: [
        'Valid index: <code>0 … count</code> (inserting at <code>count</code> is like append).',
        'Check <code>isFull()</code> before shifting.',
        'Shift right from the end: <code>for (int i = count; i &gt; index; i--) items[i] = items[i - 1];</code>',
        'Then <code>items[index] = value; count++;</code>'
      ],
      code: `public void insertElement(int value, int index) {
    if (index < 0 || index > count) {
        System.out.println("Invalid index");
        return;
    }
    if (isFull()) {
        System.out.println("Array is full - cannot insert");
        return;
    }
    for (int i = count; i > index; i--)
        items[i] = items[i - 1];
    items[index] = value;
    count++;
}`,
      note: 'Shifting in reverse (from <code>count</code> down to <code>index + 1</code>) is what stops the copy from overwriting values that have not been moved yet. The valid index range is <code>0 … count</code> inclusive.',
      arNote: 'الزحزحة بتبدأ من الآخر لتحت عشان ما نمسحش قيم قبل ما ننقلها. الـ index المسموح من 0 لـ count.'
    },
    {
      id: 'array-delete', topic: 'Array class', title: 'deleteAtIndex(int index)',
      task: 'Write <code>deleteAtIndex(int index)</code> for the <code>Array</code> class. It removes the item at <code>index</code>, shifts the following items left, and clears the old last slot.',
      arTask: "اكتبي deleteAtIndex لحذف عنصر من الموضع المحدد وتحديث المصفوفة وعدد العناصر.",
      ar: 'اكتبي deleteAtIndex(index): تتأكد إن الـ index صح، تزحزح شمال، تفضّي آخر خانة، وتنقص count.',
      req: [
        'Valid index: <code>0 … count - 1</code>.',
        'Shift left: <code>for (int i = index; i &lt; count - 1; i++) items[i] = items[i + 1];</code>',
        'Clear the tail slot: <code>items[count - 1] = 0;</code>',
        'Then <code>count--;</code>'
      ],
      code: `public void deleteAtIndex(int index) {
    if (index < 0 || index >= count) {
        System.out.println("Invalid index");
        return;
    }
    for (int i = index; i < count - 1; i++)
        items[i] = items[i + 1];
    items[count - 1] = 0;
    count--;
}`,
      note: 'The loop stops at <code>count - 1</code> so <code>items[i + 1]</code> never goes past the last stored item. Clearing <code>items[count - 1]</code> keeps the empty part of the array clean.',
      arNote: 'اللف بيقف عند count − 1 عشان items[i+1] ما يخرجش بره العناصر المخزنة، وبعدين نصفّر آخر خانة وننقص count.'
    },
    {
      id: 'array-search', topic: 'Array class', title: 'linearSearch(int target)',
      task: 'Write <code>linearSearch(int target)</code> for the <code>Array</code> class. Return the index of the first matching item, or <code>-1</code> if the target is not found.',
      arTask: "اكتبي linearSearch للبحث عن أول ظهور لقيمة محددة وإرجاع موضعها، أو −1 عند عدم العثور عليها.",
      ar: 'اكتبي linearSearch(target): لفّي من 0 لحد count − 1 ورجّعي أول index فيه الهدف، ولو مفيش رجّعي −1.',
      req: [
        'Loop over the stored items only: <code>i &lt; count</code>.',
        'Return the first index where <code>items[i] == target</code>.',
        'Return <code>-1</code> after the loop.'
      ],
      code: `public int linearSearch(int target) {
    for (int i = 0; i < count; i++) {
        if (items[i] == target)
            return i;
    }
    return -1;
}`,
      note: 'The loop must stop at <code>count</code>, not <code>items.length</code>, so the empty slots are ignored. Returning <code>-1</code> after the loop means "not found".',
      arNote: 'اللف لحد count مش length، و −1 معناها مش موجود.'
    },
    {
      id: 'sll-add', topic: 'Singly linked list', title: 'add(int data)',
      task: 'For a <code>SinglyLinkedList</code> with <code>head</code> and <code>tail</code> references, write <code>add(int data)</code> that appends a new node at the end. Handle the empty list.',
      arTask: "اكتبي add لإضافة عقدة إلى نهاية SinglyLinkedList مع التعامل مع القائمة الفارغة.",
      ar: 'اكتبي add للـ singly linked list: لو الليست فاضية خلي head و tail على الـ node الجديدة، ولو مش فاضية اربطي tail.next وبعدين حرّكي tail.',
      req: [
        'Create <code>Node newNode = new Node(data);</code>',
        'Empty list (<code>head == null</code>): <code>head = newNode; tail = newNode;</code>',
        'Otherwise: <code>tail.next = newNode; tail = newNode;</code>'
      ],
      code: `public void add(int data) {
    Node newNode = new Node(data);
    if (head == null) {
        head = newNode;
        tail = newNode;
    } else {
        tail.next = newNode;
        tail = newNode;
    }
}`,
      note: 'Two cases only: an empty list (both references point to the new node) or a non-empty list (link the old tail, then advance <code>tail</code>). Adding at the tail is O(1) because we keep a <code>tail</code> reference.',
      arNote: 'حالتين: فاضية (head و tail للـ node الجديدة) أو فيها عناصر (tail.next للـ node الجديدة وبعدين tail يتحرك).'
    },
    {
      id: 'sll-delete', topic: 'Singly linked list', title: 'delete(int item)',
      task: 'Write <code>delete(int item)</code> for a <code>SinglyLinkedList</code> with <code>head</code> and <code>tail</code>. Remove the first node whose data equals <code>item</code>, handling: empty list, the head, the middle, and the tail.',
      arTask: "اكتبي delete لحذف أول عقدة تطابق القيمة، مع مراعاة حالات القائمة الفارغة والأول والوسط والآخر.",
      ar: 'اكتبي delete(item): غطّي الليست الفاضية، والحذف من الأول، ومن النص، ومن الآخر مع تحديث tail.',
      req: [
        'Empty list: return immediately.',
        'Head match: <code>head = head.next;</code> and if the list is now empty set <code>tail = null</code>.',
        'Otherwise stop <b>before</b> the target node: check <code>current.next.data == item</code>.',
        'If the removed node is the tail, move <code>tail = current</code>.',
        'Unlink with <code>current.next = current.next.next;</code>'
      ],
      code: `public void delete(int item) {
    if (head == null) return;
    if (head.data == item) {
        head = head.next;
        if (head == null) tail = null;
        return;
    }
    Node current = head;
    while (current.next != null) {
        if (current.next.data == item) {
            if (current.next == tail) tail = current;
            current.next = current.next.next;
            return;
        }
        current = current.next;
    }
}`,
      note: 'Stopping at <code>current.next</code> is the standard singly-list deletion trick: you need the node before the target to change its <code>next</code>. Do not forget to update <code>tail</code> when the deleted node was the last one, and to set <code>tail = null</code> when deleting the head empties the list.',
      arNote: 'بنوقف عند اللي قبل المطلوب عشان نعدّل الـ next بتاعه. لو المحذوف كان الآخر لازم tail يرجع للـ current، ولو الليست فضيت tail يبقى null.'
    },
    {
      id: 'dll-add', topic: 'Doubly linked list', title: 'add(int data)',
      task: 'For a <code>DoublyLinkedList</code> with <code>head</code> and <code>tail</code>, write <code>add(int data)</code> that appends the new node at the end. Each node has <code>data</code>, <code>next</code> and <code>prev</code>.',
      arTask: "اكتبي add لإضافة عقدة في نهاية DoublyLinkedList، مع مراعاة الروابط في الاتجاهين.",
      ar: 'اكتبي add للـ doubly linked list: newNode.prev = tail، وبعدين tail.next = newNode، وبعدين tail = newNode. ولو فاضية head و tail للـ node الجديدة.',
      req: [
        'Empty list: <code>head = newNode; tail = newNode;</code>',
        'Non-empty: <code>newNode.prev = tail;</code>',
        'Then <code>tail.next = newNode;</code>',
        'Finally <code>tail = newNode;</code>'
      ],
      code: `public void add(int data) {
    Node newNode = new Node(data);
    if (head == null) {
        head = newNode;
        tail = newNode;
    } else {
        newNode.prev = tail;
        tail.next = newNode;
        tail = newNode;
    }
}`,
      note: 'Three steps in order: link the new node back to the old tail (<code>prev</code>), link the old tail forward (<code>next</code>), then move <code>tail</code>. The new node\'s <code>next</code> is already <code>null</code> from the constructor.',
      arNote: 'تلات خطوات بالترتيب: prev للـ node الجديدة، next للـ tail القديم، وبعدين حرّكي الـ tail.'
    },
    {
      id: 'dll-insert-pos', topic: 'Doubly linked list', title: 'insertAtPosition(int item, int pos)',
      task: 'Write <code>insertAtPosition(int item, int pos)</code> for a <code>DoublyLinkedList</code> (with <code>head</code>, <code>tail</code> and <code>size()</code>). Insert the new node so that it becomes the node at index <code>pos</code> (0 = head, <code>size()</code> = after tail). Reject an invalid position.',
      arTask: "اكتبي insertAtPosition لإدراج عقدة في الموضع pos مع رفض الموضع غير الصحيح.",
      ar: 'اكتبي insertAtPosition للـ doubly: راجعي الـ pos، غطّي الأول والآخر والوسط، وفي النص عدّلي 4 روابط (prev و next للجديدة واتجاهين للجيران).',
      req: [
        'Valid position: <code>0 … size()</code>.',
        '<code>pos == 0</code>: link before the head and update <code>head</code>.',
        '<code>pos == size()</code>: link after the tail and update <code>tail</code>.',
        'Middle: find <code>current</code> at index <code>pos</code>, then fix four links.'
      ],
      code: `public void insertAtPosition(int item, int pos) {
    if (pos < 0 || pos > size()) {
        System.out.println("Invalid position");
        return;
    }
    Node newNode = new Node(item);
    if (pos == 0) {
        if (head == null) { head = tail = newNode; return; }
        newNode.next = head;
        head.prev = newNode;
        head = newNode;
        return;
    }
    if (pos == size()) {
        newNode.prev = tail;
        tail.next = newNode;
        tail = newNode;
        return;
    }
    Node current = head;
    for (int i = 0; i < pos; i++) current = current.next;
    newNode.prev = current.prev;
    newNode.next = current;
    current.prev.next = newNode;
    current.prev = newNode;
}`,
      note: 'Validate the position first. In the middle case, <code>current</code> ends up as the node currently at <code>pos</code>, and the new node is linked between <code>current.prev</code> and <code>current</code>: four reference changes in total.',
      arNote: 'بعد التحقق من الـ pos، في حالة النص بتلفي للـ node اللي عند pos وتربطي الجديدة بينها وبين اللي قبلها بأربع روابط.'
    },
    {
      id: 'stack-push-pop', topic: 'Stack', title: 'ArrayStack: push() and pop()',
      task: 'For the <code>ArrayStack</code> class (fields <code>int[] stack</code>, <code>int top = -1</code>, <code>int capacity</code>, and existing <code>isEmpty()</code> / <code>isFull()</code>), write <code>push(int item)</code> and <code>pop()</code> with overflow and underflow checks.',
      arTask: "اكتبي push وpop في ArrayStack مع التعامل مع حالات الامتلاء والفراغ.",
      ar: 'اكتبي push و pop للـ ArrayStack: push تتأكد من isFull وتطبع Stack Overflow وترجع، وبعدين stack[++top] = item. pop تتأكد من isEmpty وتطبع Underflow وترجع −1، وبعدين return stack[top--].',
      req: [
        '<code>push</code>: if <code>isFull()</code> print "Stack Overflow! Cannot push ..." and return.',
        'Store with pre-increment: <code>stack[++top] = item;</code>',
        '<code>pop</code>: if <code>isEmpty()</code> print the underflow message and return <code>-1</code>.',
        'Return the value, then move top down: <code>return stack[top--];</code>'
      ],
      code: `public void push(int item) {
    if (isFull()) {
        System.out.println("Stack Overflow! Cannot push " + item);
        return;
    }
    stack[++top] = item;
}

public int pop() {
    if (isEmpty()) {
        System.out.println("Stack Underflow! The stack is empty.");
        return -1;
    }
    return stack[top--];
}`,
      note: '<code>++top</code> increments before storing, so the first push writes to index 0. <code>top--</code> returns the current top value first, then decrements. Check overflow / underflow <b>before</b> touching the array.',
      arNote: '++top بتزوّد قبل التخزين، و top-- بترجّع القيمة الأول وبعدين تنقص. اتأكدي من الـ overflow والـ underflow قبل ما تلمسي الـ array.'
    },
    {
      id: 'queue-array', topic: 'Queue', title: 'ArrayQueue: enqueue() and dequeue()',
      task: 'For the circular <code>ArrayQueue</code> class (fields <code>int[] queue</code>, <code>int front = 0</code>, <code>int rear = -1</code>, <code>int capacity</code>, <code>int count</code>, with <code>isEmpty()</code> and <code>isFull()</code>), write <code>enqueue(int item)</code> and <code>dequeue()</code> using modulo wrap-around.',
      arTask: "اكتبي enqueue وdequeue في ArrayQueue الدائرية مع التعامل مع حالات الامتلاء والفراغ.",
      ar: 'اكتبي enqueue و dequeue للـ circular ArrayQueue: الـ rear والـ front بيلفّوا بـ % capacity، مع فحص الـ overflow والـ underflow وتحديث count.',
      req: [
        '<code>enqueue</code>: if full, print overflow and return.',
        'Advance the rear and wrap: <code>rear = (rear + 1) % capacity;</code>',
        'Store <code>queue[rear] = item;</code> then <code>count++;</code>',
        '<code>dequeue</code>: if empty, print underflow and return <code>-1</code>.',
        'Read <code>queue[front]</code>, advance <code>front = (front + 1) % capacity;</code>, <code>count--;</code>, return the saved item.'
      ],
      code: `public void enqueue(int item) {
    if (isFull()) {
        System.out.println("Queue Overflow! Cannot enqueue " + item);
        return;
    }
    rear = (rear + 1) % capacity;
    queue[rear] = item;
    count++;
}

public int dequeue() {
    if (isEmpty()) {
        System.out.println("Queue Underflow! The queue is empty.");
        return -1;
    }
    int dequeuedItem = queue[front];
    front = (front + 1) % capacity;
    count--;
    return dequeuedItem;
}`,
      note: 'The modulo <code>% capacity</code> is the whole trick: after the last cell, <code>rear</code> and <code>front</code> wrap back to index 0, so freed cells at the beginning are reused (no false overflow). Save the front value in a variable before moving <code>front</code>.',
      arNote: 'الـ % capacity هو اللي بيرجّع الـ rear والـ front لأول الـ array فبتستفيدي بالخانات اللي فضيت. خزّني قيمة الـ front في متغير قبل ما تحرّكي الـ front.'
    },
    {
      id: 'queue-linked', topic: 'Queue', title: 'LinkedQueue: enqueue() and dequeue()',
      task: 'For a <code>LinkedQueue</code> with <code>Node front</code>, <code>Node rear</code> and <code>int count</code> (and existing <code>isEmpty()</code>), write <code>enqueue(int item)</code> and <code>dequeue()</code>, handling the empty and one-element cases.',
      arTask: "اكتبي enqueue وdequeue في LinkedQueue مع مراعاة القائمة الفارغة أو التي بها عنصر واحد.",
      ar: 'اكتبي enqueue و dequeue للـ LinkedQueue: في enqueue لو فاضية front و rear للـ node الجديدة، ولو مش فاضية اربطي rear.next وحرّكي rear. في dequeue شيل الـ front، ولو فضيت خلي rear = null.',
      req: [
        '<code>enqueue</code>: create the node; if empty set <code>front = rear = newNode;</code>, else <code>rear.next = newNode; rear = newNode;</code>',
        'Always <code>count++;</code>',
        '<code>dequeue</code>: if empty, print underflow and return <code>-1</code>.',
        'Save <code>front.data</code>, move <code>front = front.next;</code>',
        'If <code>front == null</code> set <code>rear = null;</code>',
        'Then <code>count--;</code> and return the saved value.'
      ],
      code: `public void enqueue(int item) {
    Node newNode = new Node(item);
    if (isEmpty()) {
        front = newNode;
        rear = newNode;
    } else {
        rear.next = newNode;
        rear = newNode;
    }
    count++;
}

public int dequeue() {
    if (isEmpty()) {
        System.out.println("Queue Underflow! The queue is empty.");
        return -1;
    }
    int dequeuedItem = front.data;
    front = front.next;
    if (front == null) rear = null;
    count--;
    return dequeuedItem;
}`,
      note: 'A linked queue needs no capacity and no <code>isFull()</code>. The important corner case is dequeuing the last node: <code>front</code> becomes <code>null</code>, so <code>rear</code> must become <code>null</code> too — otherwise the next enqueue would link after a removed node.',
      arNote: 'مفيش capacity ولا isFull. أهم حالة: لما تفضي الليست بـ dequeue لازم rear يبقى null كمان، وإلا الـ enqueue اللي بعدها هيعلّق في node محذوفة.'
    },
    {
      id: 'arraylist-sort', topic: 'ArrayList', title: 'Sort ascending then descending',
      task: 'Write Java statements that sort an <code>ArrayList&lt;Integer&gt; numbers</code> in ascending order, then sort the same list in descending order. Print the list after each sort.',
      arTask: "اكتبي كودًا لترتيب ArrayList تصاعديًا ثم تنازليًا، واطبعي القائمة بعد كل ترتيب.",
      ar: 'اكتبي كود يرتّب ArrayList&lt;Integer&gt; تصاعدي بـ Collections.sort ثم تنازلي بـ reverseOrder ويطبع الليست بعد كل ترتيب.',
      req: [
        'Ascending: <code>Collections.sort(numbers);</code>',
        'Descending: <code>Collections.sort(numbers, Collections.reverseOrder());</code>',
        'Print with <code>System.out.println(numbers);</code>'
      ],
      code: `// import java.util.Collections; at the top of the source file
Collections.sort(numbers);                              // ascending
System.out.println(numbers);

Collections.sort(numbers, Collections.reverseOrder()); // descending
System.out.println(numbers);

// Alternatives:
// numbers.sort(null);
// numbers.sort(Comparator.reverseOrder());`,
      note: 'Use <code>Integer</code>, not <code>int</code>, in the generic type. <code>Collections.sort(list)</code> is ascending by natural order; passing <code>Collections.reverseOrder()</code> as the comparator gives descending order.',
      arNote: 'الـ generic لازم يكون Integer مش int. sort لوحدها تصاعدي، و reverseOrder بتخليها تنازلي.'
    },
    {
      id: 'set-duplicates', topic: 'Set', title: 'Remove duplicates keeping order',
      task: 'Given <code>ArrayList&lt;Integer&gt; list</code>, write Java code that prints the unique elements in their first-appearance order, then prints the same unique elements sorted ascending — without changing the original list.',
      arTask: "اطبعي العناصر غير المكررة حسب ترتيب أول ظهور، ثم مرتبة تصاعديًا، دون تغيير القائمة الأصلية.",
      ar: 'اكتبي كود يشيل التكرار من ArrayList مع الحفاظ على ترتيب أول ظهور (LinkedHashSet)، وبعدين يطبع نفس العناصر مرتّبة (TreeSet) من غير ما يغيّر الـ list الأصلية.',
      req: [
        'Keep first-appearance order: <code>new LinkedHashSet&lt;&gt;(list)</code>.',
        'Sorted: <code>new TreeSet&lt;&gt;(list)</code>.',
        'Print both sets; do not modify <code>list</code>.'
      ],
      code: `// import java.util.*; at the top of the source file
Set<Integer> unique = new LinkedHashSet<>(list);
System.out.println(unique);

Set<Integer> sorted = new TreeSet<>(list);
System.out.println(sorted);

// list itself is unchanged (still has duplicates and its original size)`,
      note: 'The <code>Set</code> constructor reads all the list elements and ignores duplicates. <code>LinkedHashSet</code> keeps insertion order; <code>TreeSet</code> keeps the elements sorted; the original <code>ArrayList</code> is untouched.',
      arNote: 'الـ Set constructor بيقرا عناصر الـ list وبيتجاهل التكرار. LinkedHashSet بيحافظ على ترتيب أول ظهور، و TreeSet بيرتّب، والـ list الأصلية مش بتتغير.'
    },
    {
      id: 'map-students', topic: 'Map', title: 'HashMap: student IDs to names',
      task: 'Write a Java snippet that maps student IDs (<code>Integer</code>) to names (<code>String</code>) in a <code>HashMap</code>: add 101 → "Mona" and 102 → "Ahmed", replace 101 with "Salma", print the name of 101, check whether 103 exists, remove 102, then print all entries with <code>entrySet()</code>.',
      arTask: "اكتبي كود HashMap لربط أرقام الطلاب بالأسماء وتنفيذ عمليات الإضافة والاستبدال والبحث والحذف والعرض المذكورة في السؤال.",
      ar: 'اكتبي كود HashMap للطلاب: ضيفي وحطّي قيم، استبدلي قيمة 101، اطبعي get(101)، افحصي containsKey(103)، احذفي 102، واطبعي كل الـ entries بـ entrySet.',
      req: [
        '<code>Map&lt;Integer, String&gt; students = new HashMap&lt;&gt;();</code>',
        'Use <code>put(key, value)</code>; replacing an existing key overwrites the old value.',
        'Use <code>get</code>, <code>containsKey</code>, <code>remove</code>.',
        'Traverse with <code>for (Map.Entry&lt;Integer, String&gt; e : students.entrySet())</code>.'
      ],
      code: `// import java.util.*; at the top of the source file
Map<Integer, String> students = new HashMap<>();
students.put(101, "Mona");
students.put(102, "Ahmed");
students.put(101, "Salma");   // replaces Mona

System.out.println(students.get(101));         // Salma
System.out.println(students.containsKey(103)); // false
students.remove(102);

for (Map.Entry<Integer, String> e : students.entrySet())
    System.out.println(e.getKey() + " = " + e.getValue());
// 101 = Salma`,
      note: 'The generic type needs wrapper classes: <code>Integer</code>, not <code>int</code>. <code>put</code> on an existing key replaces the value and returns the old one. <code>entrySet()</code> gives key and value together, so it is the best way to traverse a map.',
      arNote: 'الـ generics لازمها Integer مش int. put على key موجودة بتستبدل القيمة. entrySet بتديكي الـ key والـ value مع بعض فبتكون أفضل طريقة للّف على الـ Map.'
    }
  ];

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i];
      a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function fmtMs(ms) {
    var s = Math.max(0, Math.floor((ms || 0) / 1000));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    s %= 60;
    var mm = (m < 10 ? '0' : '') + m, ss = (s < 10 ? '0' : '') + s;
    return h ? h + ':' + mm + ':' + ss : mm + ':' + ss;
  }
  function readStore() {
    var d = null;
    try { d = JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch (e) { if (store) return store; }
    if (!d || typeof d !== 'object' || Array.isArray(d)) d = {};
    if (!Array.isArray(d.attempts)) d.attempts = [];
    if (!Array.isArray(d.recent)) d.recent = [];
    if (!Array.isArray(d.recentTasks)) d.recentTasks = [];
    d.attempts = d.attempts.filter(function (a) { return a && typeof a === 'object' && typeof a.tf === 'number'; }).slice(-50);
    return d;
  }
  var store = readStore();
  function saveStore() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {}
  }

  var SEC_BY_ID = {}, QINDEX = {};
  TF.forEach(function (sec) {
    SEC_BY_ID[sec.id] = sec;
    sec.qs.forEach(function (q, i) { QINDEX[sec.id + ':' + i] = { sec: sec, i: i, q: q }; });
  });
  function shortName(sec) { return SHORT[sec.id] || sec.title || sec.id; }
  function fbInner(q, ok) {
    return '<p class="prac-verdict"><b>' +
      (ok ? '✓ Correct' : '✗ Incorrect — the correct answer is ' + (q.a ? 'True' : 'False')) +
      '</b> <span class="prac-ar" dir="rtl">' +
      (ok ? '· صح' : '· الإجابة الصح: ' + (q.a ? 'True' : 'False')) + '</span></p>' +
      '<p class="prac-why">' + esc(q.w) + '</p>';
  }

  /* ---------- exam state ---------- */
  var exam = null;

  function startNewExam(focusNew) {
    if (!TF.length) return;
    store = readStore(); // include attempts and recent questions saved in other tabs
    var secs = shuffle(TF.slice()).slice(0, 5);
    var qs = secs.map(function (sec) {
      var pool = sec.qs.map(function (q, i) {
        return { key: sec.id + ':' + i, sec: sec.id, s: q.s, a: q.a, w: q.w };
      });
      var fresh = pool.filter(function (q) { return store.recent.indexOf(q.key) < 0; });
      var arr = fresh.length ? fresh : pool;
      return arr[Math.floor(Math.random() * arr.length)];
    });
    var freshT = TASKS.filter(function (t) { return store.recentTasks.indexOf(t.id) < 0; });
    var taskArr = freshT.length ? freshT : TASKS;
    var task = taskArr[Math.floor(Math.random() * taskArr.length)];
    // Remember what was used so the next papers stay different.
    store.recent = store.recent.concat(qs.map(function (q) { return q.key; })).slice(-45);
    store.recentTasks = store.recentTasks.concat([task.id]).slice(-Math.min(6, Math.max(0, TASKS.length - 1)));
    saveStore();
    exam = {
      qs: qs, task: task, picked: [null, null, null, null, null],
      submitted: false, code: null, startAt: null, elapsed: 0, attemptId: null, codeDraft: ''
    };
    root.innerHTML = examHtml();
    paintExam();
    if (focusNew) {
      var b = root.querySelector('[data-act="new"]');
      try { if (b) b.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function examHtml() {
    var t = exam.task;
    var qs = exam.qs.map(function (q, i) {
      return '<div class="prac-q" data-i="' + i + '">' +
        '<p class="prac-stmt"><b>' + (i + 1) + '.</b> <span class="pill">' + esc(shortName(SEC_BY_ID[q.sec])) + '</span> ' + esc(q.s) + '</p>' +
        '<div class="prac-tf" role="group" aria-label="Question ' + (i + 1) + ' answer">' +
          '<button type="button" class="prac-opt" data-v="true" aria-pressed="false">True</button>' +
          '<button type="button" class="prac-opt" data-v="false" aria-pressed="false">False</button>' +
        '</div>' +
        '<div class="prac-fb" hidden></div>' +
      '</div>';
    }).join('');
    var reqs = (t.req || []).map(function (r) { return '<li>' + r + '</li>'; }).join('');
    return '<div class="prac-bar">' +
        '<div class="prac-meta"><span class="prac-tag">Exam paper</span><span class="prac-clock" role="timer" aria-label="Elapsed time">00:00</span></div>' +
        '<button type="button" class="btn ghost prac-new" data-act="new">New exam</button>' +
      '</div>' +
      '<div class="prac-result" role="status" hidden></div>' +
      '<section class="prac-part">' +
        '<h4 class="prac-h">Part 1 · True or False <small>5 questions · 5 practice points</small></h4>' +
        '<p class="prac-tip">Choose True or False for each statement, then submit.<span class="tr">اختاري True أو False لكل جملة وبعدين اضغطي Submit.</span></p>' +
        '<div class="prac-qs">' + qs + '</div>' +
      '</section>' +
      '<section class="prac-part">' +
        '<h4 class="prac-h">Part 2 · Write the code <small>NetBeans · 1 task</small></h4>' +
        '<div class="prac-task">' +
          '<p class="prac-task-t"><span class="pill">' + esc(t.topic) + '</span> <b>' + esc(t.title) + '</b></p>' +
          '<p>' + t.task + '</p>' +
          '<span class="tr">' + esc(t.arTask || '') + '</span>' +
          (reqs ? '<details class="prac-hints"><summary>Optional hints · تلميحات اختيارية</summary><ul class="prac-req">' + reqs + '</ul><span class="tr">' + t.ar + '</span></details>' : '') +
          '<label class="prac-lbl" for="pracCode">Your code <small>(optional — write it in NetBeans first)</small></label>' +
          '<textarea id="pracCode" class="prac-code" spellcheck="false" autocapitalize="off" autocomplete="off" dir="ltr" placeholder="public ..."></textarea>' +
        '</div>' +
        '<div class="prac-model" hidden>' +
          '<h5>Model answer</h5>' +
          '<pre class="cli">' + esc(t.code) + '</pre>' +
          '<div class="prac-check"><b>Checklist:</b> ' + t.note + '<span class="tr">' + t.arNote + '</span></div>' +
          '<div class="prac-self" role="group" aria-label="Grade your code task">' +
            '<span class="prac-self-q">Compare your code with the model:<span class="tr">قارني كودك بالإجابة وقيّمي نفسك:</span></span>' +
            '<button type="button" class="prac-selfbtn" data-self="1" aria-pressed="false">✓ I wrote it correctly</button>' +
            '<button type="button" class="prac-selfbtn" data-self="0" aria-pressed="false">✗ I need to review it</button>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<div class="prac-actions">' +
        '<button type="button" class="btn prac-submit" data-act="submit">Submit answers</button>' +
        '<span class="prac-hint" aria-live="polite"></span>' +
      '</div>';
  }

  function correctCount() {
    if (!exam) return 0;
    var n = 0;
    for (var i = 0; i < exam.qs.length; i++) if (exam.picked[i] === exam.qs[i].a) n++;
    return n;
  }

  function paintExam() {
    if (!exam) return;
    var ex = exam;
    root.querySelectorAll('.prac-q').forEach(function (el, i) {
      var q = ex.qs[i], chosen = ex.picked[i];
      el.querySelectorAll('.prac-opt').forEach(function (b) {
        var val = b.dataset.v === 'true', on = chosen === val;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.disabled = ex.submitted;
        b.classList.toggle('is-picked', on && !ex.submitted);
        b.classList.toggle('is-right', ex.submitted && val === q.a);
        b.classList.toggle('is-wrong', ex.submitted && on && val !== q.a);
      });
      var fb = el.querySelector('.prac-fb'), ok = chosen === q.a;
      if (ex.submitted) {
        fb.hidden = false;
        fb.className = 'prac-fb ' + (ok ? 'is-ok' : 'is-bad');
        fb.innerHTML = fbInner(q, ok);
        el.classList.toggle('is-right', ok);
        el.classList.toggle('is-wrong', !ok);
      } else {
        fb.hidden = true;
        fb.innerHTML = '';
        fb.className = 'prac-fb';
        el.classList.remove('is-right', 'is-wrong');
      }
    });

    var res = root.querySelector('.prac-result');
    if (res) {
      if (ex.submitted) {
        var good = correctCount(), total = good + (ex.code === true ? 1 : 0);
        var codeTxt = ex.code === true ? '✓ correct' : ex.code === false ? '✗ review' : '— not graded';
        res.hidden = false;
        res.innerHTML = '<b>' + good + ' / 5</b> True/False <span class="prac-sep">·</span> Code: <b>' + codeTxt + '</b> <span class="prac-sep">·</span> Practice total <b>' + (ex.code === null ? 'pending' : total + ' / 6') + '</b>' +
          '<small>' + (good === 5 ? 'Full marks on True/False — check the model answer and self-grade the code task.' : 'Read each explanation below, then self-grade the code task against the model answer.') + '</small>';
      } else {
        res.hidden = true;
        res.innerHTML = '';
      }
    }

    var ta = root.querySelector('#pracCode');
    if (ta) {
      if (ta.value !== (ex.codeDraft || '')) ta.value = ex.codeDraft || '';
      ta.readOnly = ex.submitted;
    }
    var model = root.querySelector('.prac-model');
    if (model) model.hidden = !ex.submitted;
    root.querySelectorAll('.prac-selfbtn').forEach(function (b) {
      var on = ex.code === (b.dataset.self === '1');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.classList.toggle('is-on', on);
    });
    var sub = root.querySelector('[data-act="submit"]');
    if (sub) sub.hidden = ex.submitted;
    var nb = root.querySelector('[data-act="new"]');
    if (nb) nb.classList.toggle('ghost', !ex.submitted);
    var clock = root.querySelector('.prac-clock');
    if (clock) clock.textContent = fmtMs(ex.submitted ? ex.elapsed : (ex.startAt ? Date.now() - ex.startAt : 0));
    var hint = root.querySelector('.prac-hint');
    if (hint) {
      if (ex.submitted) {
        hint.textContent = ex.code === null ? 'Now self-grade the code task against the model answer.' : 'Done. Start a new exam for a fresh random paper.';
        hint.classList.remove('is-ready');
      } else {
        var left = ex.picked.filter(function (x) { return x === null; }).length;
        hint.textContent = left
          ? 'Answer ' + left + ' more True/False question' + (left === 1 ? '' : 's') + ', then submit. The code task is self-graded after you submit.'
          : 'All 5 answered — ready to submit. The code task is self-graded after you submit.';
        hint.classList.toggle('is-ready', left === 0);
      }
    }
  }

  function submitExam() {
    if (!exam || exam.submitted) return;
    if (exam.picked.some(function (x) { return x === null; })) {
      paintExam();
      var hint = root.querySelector('.prac-hint');
      if (hint) {
        hint.classList.add('is-warn');
        setTimeout(function () { hint.classList.remove('is-warn'); }, 1600);
      }
      var qs = root.querySelectorAll('.prac-q');
      for (var i = 0; i < qs.length; i++) {
        if (exam.picked[i] === null) { var b = qs[i].querySelector('.prac-opt'); if (b) try { b.focus({ preventScroll: true }); } catch (e) {} break; }
      }
      return;
    }
    exam.elapsed = exam.startAt ? Date.now() - exam.startAt : 0;
    exam.submitted = true;
    var good = correctCount();
    store = readStore();
    var attempt = {
      id: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2),
      t: Date.now(), ms: exam.elapsed, tf: good, total: 5, code: null,
      topics: exam.qs.map(function (q) { return q.sec; }), task: exam.task.id
    };
    store.attempts = store.attempts.concat([attempt]).slice(-50);
    exam.attemptId = attempt.id;
    saveStore();
    paintExam();
    renderHistory();
    try {
      if (good === 5) Study.cheer.quizAll();
      else if (good >= 3) Study.cheer.right(good);
      else if (good >= 1) Study.cheer.ok();
    } catch (e) {}
  }

  function setSelf(v) {
    if (!exam || !exam.submitted) return;
    exam.code = v;
    store = readStore();
    var ownAttempt = store.attempts.find(function (a) { return a.id && a.id === exam.attemptId; });
    if (ownAttempt) {
      ownAttempt.code = v;
      saveStore();
    }
    renderHistory();
    paintExam();
  }

  function requestNew() {
    if (!exam || !exam.submitted) {
      var touched = exam && (exam.picked.some(function (x) { return x !== null; }) || (exam.codeDraft || '').trim());
      if (touched && !confirm('Start a new exam? Your current answers and code draft will be lost.')) return;
    }
    startNewExam(true);
  }

  root.addEventListener('click', function (e) {
    var opt = e.target.closest('.prac-opt');
    if (opt) {
      if (!exam || exam.submitted) return;
      var qEl = opt.closest('.prac-q');
      if (!qEl) return;
      exam.picked[+qEl.dataset.i] = opt.dataset.v === 'true';
      paintExam();
      return;
    }
    var selfBtn = e.target.closest('[data-self]');
    if (selfBtn) { setSelf(selfBtn.dataset.self === '1'); return; }
    var act = e.target.closest('[data-act]');
    if (!act) return;
    if (act.dataset.act === 'submit') submitExam();
    else if (act.dataset.act === 'new') requestNew();
  });
  root.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'pracCode' && exam) exam.codeDraft = e.target.value;
  });

  /* ---------- stopwatch: starts when the practical tab is first shown ---------- */
  setInterval(function () {
    if (!exam || exam.submitted) return;
    var view = document.getElementById('v-practical');
    if (!view || view.hidden) return;
    if (!exam.startAt) exam.startAt = Date.now();
    var clock = root.querySelector('.prac-clock');
    if (clock) clock.textContent = fmtMs(Date.now() - exam.startAt);
  }, 500);

  /* ---------- full True/False bank (practice mode) ---------- */
  var bankBox = document.getElementById('pracBank');
  var bankFilter = 'all';
  var bankAnswered = {};

  function bankItemHtml(sec, i, q) {
    var key = sec.id + ':' + i, ans = bankAnswered[key], done = ans !== undefined, ok = done && ans === q.a;
    function cls(val) {
      if (!done) return '';
      if (val === q.a) return ' is-right';
      if (val === ans) return ' is-wrong';
      return '';
    }
    var btns = '<button type="button" class="prac-opt' + cls(true) + '" data-v="true" aria-pressed="' + (ans === true ? 'true' : 'false') + '"' + (done ? ' disabled' : '') + '>True</button>' +
      '<button type="button" class="prac-opt' + cls(false) + '" data-v="false" aria-pressed="' + (ans === false ? 'true' : 'false') + '"' + (done ? ' disabled' : '') + '>False</button>';
    return '<div class="prac-bq" data-key="' + key + '">' +
      '<p class="prac-stmt"><span class="pill">' + esc(shortName(sec)) + '</span> ' + esc(q.s) + '</p>' +
      '<div class="prac-tf" role="group" aria-label="True or False">' + btns + '</div>' +
      (done ? '<div class="prac-fb ' + (ok ? 'is-ok' : 'is-bad') + '">' + fbInner(q, ok) + '</div>' : '<div class="prac-fb" hidden></div>') +
    '</div>';
  }

  function renderBank() {
    if (!bankBox) return;
    var total = 0;
    TF.forEach(function (sec) { total += sec.qs.length; });
    var chips = '<button type="button" data-bf="all" aria-pressed="' + (bankFilter === 'all') + '">All (' + total + ')</button>' +
      TF.map(function (sec) {
        return '<button type="button" data-bf="' + sec.id + '" aria-pressed="' + (bankFilter === sec.id) + '">' + esc(shortName(sec)) + ' (' + sec.qs.length + ')</button>';
      }).join('');
    var list = [], shown = 0, note = '';
    TF.forEach(function (sec) {
      if (bankFilter !== 'all' && bankFilter !== sec.id) return;
      if (bankFilter === sec.id) note = '<p class="prac-bank-note"><b>' + esc(sec.title) + '</b> — ' + esc(sec.note) + '</p>';
      sec.qs.forEach(function (q, i) { list.push(bankItemHtml(sec, i, q)); shown++; });
    });
    bankBox.innerHTML = '<div class="filters prac-bank-filters" role="group" aria-label="Filter questions by topic">' + chips + '</div>' +
      '<p class="prac-bank-count">Showing <b>' + shown + '</b> of ' + total + ' questions. Click True or False to check yourself.<span class="tr">اضغطي True أو False وهيبان على طول صح ولا غلط مع السبب.</span></p>' +
      note + '<div class="prac-bank-list">' + list.join('') + '</div>';
  }

  if (bankBox) bankBox.addEventListener('click', function (e) {
    var chip = e.target.closest('button[data-bf]');
    if (chip) { bankFilter = chip.dataset.bf; renderBank(); return; }
    var b = e.target.closest('.prac-bq .prac-opt');
    if (!b) return;
    var item = b.closest('.prac-bq'), key = item.dataset.key;
    if (!key || bankAnswered[key] !== undefined) return;
    var rec = QINDEX[key];
    if (!rec) return;
    bankAnswered[key] = b.dataset.v === 'true';
    item.outerHTML = bankItemHtml(rec.sec, rec.i, rec.q);
  });

  /* ---------- attempts history ---------- */
  var histBox = document.getElementById('pracHistory');
  function renderHistory() {
    if (!histBox) return;
    var attempts = store.attempts || [];
    if (!attempts.length) {
      histBox.innerHTML = '<p class="muted">No attempts yet. Your score, time and code self-check are saved here on this device after each exam.<span class="tr">لسه محليتيش امتحان — أول ما تسلّمي، النتيجة والوقت هيتسجّلوا هنا على الجهاز.</span></p>';
      return;
    }
    var best = 0, sum = 0;
    attempts.forEach(function (a) { best = Math.max(best, a.tf || 0); sum += a.tf || 0; });
    var last = attempts[attempts.length - 1];
    var avg = (sum / attempts.length).toFixed(1);
    var rows = attempts.slice(-12).reverse().map(function (a) {
      var d = new Date(a.t), when = '';
      try { when = d.toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) {}
      var code = a.code === true ? 'Code ✓ correct' : a.code === false ? 'Code ✗ review' : 'Code —';
      var cls = a.tf >= 4 ? ' good' : a.tf <= 2 ? ' bad' : '';
      return '<li><span class="prac-hs' + cls + '">True/False ' + a.tf + '/5</span>' +
        '<span class="prac-hc">' + code + '</span>' +
        '<span class="prac-hc">' + fmtMs(a.ms || 0) + '</span>' +
        '<span class="prac-ht">' + esc(when) + '</span></li>';
    }).join('');
    histBox.innerHTML = '<div class="prac-hist-head"><span class="prac-hist-sum">Attempts: <b>' + attempts.length + '</b> · Best: <b>' + best + '/5</b> · Average: <b>' + avg + '/5</b>' +
      '<span class="tr">آخر محاولة: ' + last.tf + '/5 · النتيجة من 5 في أسئلة الصح والغلط + سؤال الكود.</span></span>' +
      '<button type="button" class="btn ghost" data-act="clear-history">Clear history</button></div>' +
      '<ul class="prac-hist">' + rows + '</ul>';
  }
  if (histBox) histBox.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act="clear-history"]');
    if (!b) return;
    if (!confirm('Clear all practical exam attempts on this device?')) return;
    store = readStore();
    store.attempts = [];
    if (exam) exam.attemptId = null;
    saveStore();
    renderHistory();
  });

  window.addEventListener('storage', function (e) {
    if (e.key !== STORE_KEY && e.key !== null) return;
    store = readStore();
    renderHistory();
  });
  startNewExam(false);
  renderBank();
  renderHistory();
})();
