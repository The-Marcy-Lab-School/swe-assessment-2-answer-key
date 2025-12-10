# Section 2 — System Design

Loom Link: (No recording available for answer key, see notes below instead)
UML Diagram: ![UML Diagram](./uml-diagram.png)

## Notes:

### System Functionality Coverage

**Menu Management: Restaurant → MenuItem (1:many)**
* addMenuItem(), removeMenuItem(), getMenu() methods
* Menu stored as array property in Restaurant

**Order Placement: Customer → Order → OrderItem → MenuItem**
* Customer invokes placeOrder(restaurant, items)
* Creates Order instance with customer and restaurant references
* Order contains OrderItem instances that reference MenuItems
* Restaurant notified via receiveOrder(order)

**Status Management:**
* Order has status property (pending, in progress, picked up, delivered)
* Restaurant invokes updateOrderStatus(orderId, status)
* Order has updateStatus() for validation and state changes

### Relationships

* Restaurant manages MenuItems (1:many): Array storage for inventory
* Restaurant receives Orders (1:many): Track all orders placed
* Customer places Orders (1:many): Order history capability
* Order contains OrderItems (1:many): Multiple items per order
* OrderItem references MenuItem (1:1): Link to menu data

### Design Decisions

One significant design decision I made was creating a separate OrderItem class rather than storing MenuItem instances directly in the Order. I considered three alternatives:

1. First, I could have stored MenuItems directly in the Order with a quantity property added to MenuItem. However, this would have polluted the MenuItem class with order-specific data and made it difficult to track different quantities for the same item across multiple orders.

2. Second, I could have stored just item IDs and quantities as plain objects in the Order. This would be simpler but would require repeated lookups of MenuItem data every time we needed item details like price or name, increasing coupling between Order and Restaurant.

3. I chose to create OrderItem as a separate class because it maintains single responsibility - OrderItem handles the relationship between an order and a specific menu item, including quantity and subtotal calculations. The calculateSubtotal() method encapsulates the logic of multiplying quantity by the MenuItem's price. This design also makes it easy to extend - if we later need to add modifiers, special instructions, or promotional pricing, those responsibilities naturally belong in OrderItem without cluttering either Order or MenuItem.

Another key decision was where to store the totalPrice calculation. I placed the calculateTotal() method in the Order class rather than calculating it on-the-fly every time. This allows the total to be stored as an instance property, which is useful for order history and reduces repeated calculations. The method iterates through the items array, invokes calculateSubtotal() on each OrderItem, and sums the results.
