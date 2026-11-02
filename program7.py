while True:
    choice = input("Enter a number(1 -10) or q to quit")
   
    match choice:
        case 'q':
            print("Bye")
            break
        case  "1" | "2" | "3":
            print("Small")
        case  "4" | "5" | "6":
            print("Medium")
        case  "7" | "8" | "9":
            print("Large")
        case _:
            print("Invalid output")
