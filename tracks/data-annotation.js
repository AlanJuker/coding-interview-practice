// DataAnnotation coding qualification: reading code, best practices, edge cases and judging AI answers.
// All questions are original practice material.
addTrack({
  id: "data-annotation",
  title: "DataAnnotation: code analysis",
  description: "Read code, spot best practices and edge cases, and justify which of two AI answers is better.",
  size: 8,
  questions: [
    {
      id: "da-01",
      type: "mc",
      topic: "Best practices",
      prompt: 'A user asks: "Write a function that returns True if every number in a list is positive." Which solution best follows programming best practices?',
      code: `# Solution A
function all_positive(list nums)
    if nums[0] > 0
        if nums[1] > 0
            if nums[2] > 0
                return true
    return false

# Solution B
function is_positive(number n)
    return n > 0

function all_positive(list nums)
    for n in nums:
        if is_positive(n) == false
            return false
    return true

# Solution C
function all_positive(list nums)
    first = nums[0] > 0
    second = nums[1] > 0
    third = nums[2] > 0
    if first and second and third
        return true
    return false`,
      options: ["Solution A", "Solution B", "Solution C", "All three are equally good"],
      answer: 1,
      explanation: "B works for lists of any length, does not repeat itself, and moves the check into a small reusable function. A and C hard-code indexes 0, 1 and 2, so they break on lists of any other length and repeat the same logic.",
    },
    {
      id: "da-02",
      type: "mc",
      topic: "Reading code",
      prompt: 'What does mystery("banana") return?',
      code: `def mystery(s):
    result = ""
    for ch in s:
        if ch not in result:
            result += ch
    return result`,
      options: ['"banana"', '"ban"', '"bn"', '"ananab"'],
      answer: 1,
      explanation: "It adds each letter only the first time it appears: b, a, n.",
    },
    {
      id: "da-03",
      type: "mc",
      topic: "Finding bugs",
      prompt: "What is the main problem with this function?",
      code: `def average(nums):
    total = 0
    for i in range(1, len(nums)):
        total += nums[i]
    return total / len(nums)`,
      options: [
        "It should use // instead of /",
        "It skips the first element",
        "It fails with a single element",
        "Nothing is wrong with it",
      ],
      answer: 1,
      explanation: "range(1, len(nums)) starts at 1, so nums[0] is never added (an off-by-one bug). It should be range(len(nums)), or simply sum(nums).",
    },
    {
      id: "da-04",
      type: "mc",
      topic: "Edge cases",
      prompt: "With average fixed (it sums every element and divides by len(nums)), what happens with average([])?",
      options: ["Returns 0", "Returns None", "Raises ZeroDivisionError", "Returns an empty list"],
      answer: 2,
      explanation: "len([]) is 0, so it divides by zero. A good version checks if not nums: before dividing.",
    },
    {
      id: "da-05",
      type: "mc",
      topic: "Python gotchas",
      prompt: "What gets printed?",
      code: `def add_item(item, bag=[]):
    bag.append(item)
    return bag

add_item("a")
print(add_item("b"))`,
      options: ["['b']", "['a', 'b']", "['a']", "An error"],
      answer: 1,
      explanation: "The default list is created once and shared between calls. The right way is bag=None and creating the list inside the function.",
    },
    {
      id: "da-06",
      type: "mc",
      topic: "Efficiency",
      prompt: "Both functions check whether a list has duplicates. Which statement is true?",
      code: `def has_dup_a(nums):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                return True
    return False

def has_dup_b(nums):
    return len(set(nums)) != len(nums)`,
      options: [
        "A is O(n²) and B is O(n)",
        "Both are O(n)",
        "A is O(n) and B is O(n²)",
        "B gives different results than A",
      ],
      answer: 0,
      explanation: "A compares every pair with two nested loops: O(n²). B builds a set once: O(n) on average. Both give the same result for numbers.",
    },
    {
      id: "da-07",
      type: "mc",
      topic: "Following instructions",
      prompt: 'The user asks: "Return the list sorted from largest to smallest without changing the original list." What is wrong with this answer?',
      code: `def sort_desc(nums):
    nums.sort(reverse=True)
    return nums`,
      options: [
        "It sorts smallest to largest",
        "It changes the original list",
        "It fails with negative numbers",
        "Nothing is wrong with it",
      ],
      answer: 1,
      explanation: "list.sort() sorts in place, so it changes the user's list. The right answer is return sorted(nums, reverse=True), which builds a new list.",
    },
    {
      id: "da-08",
      type: "mc",
      topic: "Reading code",
      prompt: "What is the value of result?",
      code: `result = [x * 2 for x in range(5) if x % 2 == 0]`,
      options: ["[0, 4, 8]", "[2, 6]", "[0, 2, 4]", "[0, 4, 8, 12]"],
      answer: 0,
      explanation: "range(5) gives 0 to 4. The even ones are 0, 2 and 4, and doubling them gives 0, 4 and 8.",
    },
    {
      id: "da-09",
      type: "mc",
      topic: "Fact-checking",
      prompt: "An AI answer about Python makes four claims. Which one is false?",
      options: [
        "Dicts keep insertion order (3.7+)",
        "Tuples can be changed after creation",
        "A set never stores duplicates",
        "Strings are immutable",
      ],
      answer: 1,
      explanation: "Tuples are immutable: they cannot be changed after they are created. The other three claims are true.",
    },
    {
      id: "da-10",
      type: "mc",
      topic: "Readability",
      prompt: "Which change improves the readability of this function the most?",
      code: `def f(l):
    return [i for i in l if i % 2 == 0]`,
      options: [
        "Use names that say what it does",
        "Rewrite it with a while loop",
        "Put it all on one line",
        "Remove the list comprehension",
      ],
      answer: 0,
      explanation: "f, l and i say nothing. Something like def even_numbers(numbers): return [n for n in numbers if n % 2 == 0] reads without comments. The list comprehension is already clear.",
    },
    {
      id: "da-11",
      type: "open",
      topic: "Justification",
      prompt: 'Two AI answers solve "reverse a string in Python without using slicing". Answer X uses a for loop. Answer Y uses s[::-1] and explains the code very well. Which one is better and why? Write 2–3 sentences with concrete evidence.',
      modelAnswer: "X is better. The user explicitly asked not to use slicing, and Y uses s[::-1], which is slicing, so it ignores the instruction even though its explanation is better. Following the instructions matters more than clarity. A fair point for Y: its explanation is clearer.",
    },
    {
      id: "da-12",
      type: "open",
      topic: "Justification",
      prompt: 'The user asks "count the vowels in a text". The AI answer is below. Rate it and explain in 2–3 sentences what is good and what is missing.',
      code: `def count_vowels(text):
    return sum(1 for ch in text if ch in "aeiou")`,
      modelAnswer: 'It is short, readable and correct for lowercase text, but it ignores uppercase: count_vowels("HELLO") returns 0 instead of 2. Looping over text.lower() fixes it. It also misses accented vowels (á, é…), worth mentioning if the text can be in another language.',
    },
  ],
});
