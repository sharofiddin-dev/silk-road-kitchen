# UML drawing guide

Status: proposed design for hand drawing. The lab requires photographs named
`class-diagram.png` and `sequence-diagram.png` in this folder. These Markdown
diagrams help draw them; photographs have not yet been provided.

## Class diagram

An empty operation result below is written as `void`. `BookingStatus` has values
`requested`, `confirmed`, `cancelled`. `Date` and `Time` describe conceptual UML
types; TypeScript storage uses the formats in `specs/tech-stack.md`.

```mermaid
classDiagram
    class Customer {
        +String id
        +String name
        +String phone
    }
    class Table {
        +String id
        +int number
        +int seats
        +isFree(Date date, Time time) bool
    }
    class Booking {
        +String id
        +String reference
        +Date date
        +Time time
        +int guests
        +BookingStatus status
        +confirm() void
        +cancel() void
    }
    class PreOrder {
        +String id
        +total() int
        +cookingStart(DateTime arrival) DateTime
    }
    class OrderItem {
        +int quantity
        +subtotal() int
    }
    class MenuItem {
        +String id
        +String name
        +String description
        +String category
        +int priceUZS
        +int preparationMinutes
        +String image
    }
    Customer "1" --> "0..*" Booking : makes
    Booking "0..*" --> "1" Table : reserves
    Booking "1" *-- "0..1" PreOrder : owns
    PreOrder "1" *-- "1..*" OrderItem : contains
    OrderItem "0..*" --> "1" MenuItem : refers to
```

Filled diamonds are on Booking and PreOrder: neither a pre-order without its
booking nor an order item without its pre-order has an independent lifetime.
Cancelling a booking changes its status; it does not erase its history.
Prices and quantities are integers. The conceptual methods can be implemented
as simple typed functions. Availability duration must be agreed before Phase 3.

## Sequence diagram

```mermaid
sequenceDiagram
    actor Guest
    participant App
    participant Service as BookingService
    participant Tables as Table
    participant Kitchen as Kitchen (local demo)
    Guest->>App: chooseSlot(date, time, guests)
    App->>Service: findFreeTable(date, time, guests)
    loop Each table with enough seats
        Service->>Tables: isFree(date, time)
        Tables-->>Service: true / false
    end
    Service-->>App: table / no table
    alt No free table
        App-->>Guest: unavailable; suggest another time
        Guest->>App: choose another slot and retry
    else Table found
        App-->>Guest: available; show pre-order deadline
        loop Each selected dish
            Guest->>App: addDish(menuItemId, quantity)
            App-->>Guest: updated items and UZS total
        end
        Guest->>App: confirm(name, phone)
        App->>Service: createBooking(slot, guests, customer, items)
        Service->>Tables: recheck availability
        Tables-->>Service: true / false
        Note over Service: Validate fields, quantities and 2h deadline if items exist
        alt Unavailable or invalid
            Service-->>App: error; no booking created
            App-->>Guest: reason and recovery action
        else Valid
            Note over Service: Create confirmed Booking and optional PreOrder together
            opt Has pre-order
                Service->>Kitchen: notify(items, quantities, arrival, cookingStart)
                Kitchen-->>Service: local ticket created
            end
            Service-->>App: booking and confirmation reference
            App-->>Guest: confirmation summary
        end
    end
```

Phase 5 adds durable local saving before reporting success. A failed storage
write must show an error, preserve the draft and avoid claiming confirmation.
No server or real kitchen messaging exists in this MVP.
