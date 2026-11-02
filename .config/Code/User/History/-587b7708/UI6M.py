while True:
    command = input("Enter a command")

    match command:
        case "hello":
            print("hello")
        case "bye":
            print("bye")
        case "quit":
            print("goodbye!")
            break
        case _:
            print("unknown command")