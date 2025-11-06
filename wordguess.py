import random
import time
import os

# Word list (you can edit or add your own)
WORDS = [
    "python", "programming", "computer", "science", "hangman",
    "guitar", "doctor", "keyboard", "internet", "sanatan",
    "events", "bandish", "galaxy", "machine", "learning"
]

def clear_screen():
    os.system('cls' if os.name == 'nt' else 'clear')

def show_intro():
    clear_screen()
    print("🎮 WELCOME TO WORD GUESS GAME 🎮")
    print("-" * 35)
    print("Rules:")
    print("1️⃣  You must guess the secret word letter by letter.")
    print("2️⃣  You have limited wrong attempts (6 total).")
    print("3️⃣  Each correct guess fills in the blanks.")
    print("4️⃣  Guess all letters before you run out of tries!")
    print("-" * 35)
    input("Press Enter to start...")

def choose_word():
    return random.choice(WORDS)

def display_word(word, guessed_letters):
    return " ".join([letter if letter in guessed_letters else "_" for letter in word])

def play_game():
    clear_screen()
    word = choose_word()
    guessed_letters = set()
    wrong_guesses = 0
    max_attempts = 6

    print("Game started! Good luck!\n")

    while wrong_guesses < max_attempts:
        print(f"Word: {display_word(word, guessed_letters)}")
        print(f"Wrong guesses: {wrong_guesses}/{max_attempts}")
        guess = input("Enter a letter: ").lower().strip()

        if not guess.isalpha() or len(guess) != 1:
            print("❌ Enter only a single letter.")
            continue

        if guess in guessed_letters:
            print("⚠️ You already guessed that letter.")
            continue

        guessed_letters.add(guess)

        if guess in word:
            print("✅ Correct guess!")
            if all(letter in guessed_letters for letter in word):
                print(f"\n🎉 You WON! The word was '{word}'.")
                break
        else:
            wrong_guesses += 1
            print("❌ Wrong guess!")

        print()
        time.sleep(1)
        clear_screen()

    if wrong_guesses == max_attempts:
        print(f"😞 You lost! The word was '{word}'. Better luck next time!\n")

def main():
    while True:
        show_intro()
        play_game()
        again = input("Play again? (y/n): ").lower().strip()
        if again != "y":
            print("👋 Thanks for playing! Goodbye!")
            break

if __name__ == "__main__":
    main()
