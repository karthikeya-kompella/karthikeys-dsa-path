export const dsaSeedTopics = [
  // Arrays & Basic Data Structures
  {
    title: "Arrays",
    description: "Linear data structure with contiguous memory allocation",
    category: "Data Structures",
    icon: "LayoutGrid",
    theory: "# Arrays\n\nA linear data structure where elements are stored in contiguous memory locations.\n\n## Key Concepts\n- Random access: O(1)\n- Insertion/Deletion: O(n)\n- Fixed size (in most languages)\n\n## Common Operations\n- Traversal\n- Insertion\n- Deletion\n- Search\n\n## Use Cases\n- When you need fast access by index\n- When size is known beforehand\n- Base for other data structures"
  },
  {
    title: "Strings",
    description: "Sequence of characters, typically immutable",
    category: "Data Structures",
    icon: "Type",
    theory: "# Strings\n\nA sequence of characters used for text manipulation.\n\n## Key Operations\n- Concatenation\n- Substring\n- Pattern Matching\n- Reversal\n\n## Common Algorithms\n- KMP Algorithm\n- Rabin-Karp\n- Z Algorithm"
  },
  {
    title: "Matrix/Grid",
    description: "Two-dimensional array with rows and columns",
    category: "Data Structures",
    icon: "Grid3x3",
    theory: "# Matrix/Grid\n\n2D array structure for representing data in rows and columns.\n\n## Common Problems\n- Matrix traversal (spiral, diagonal)\n- Matrix rotation\n- Search in sorted matrix\n- Dynamic Programming on grids"
  },

  // Linked Data Structures
  {
    title: "Linked List",
    description: "Linear data structure with nodes connected by pointers",
    category: "Data Structures",
    icon: "Link",
    theory: "# Linked List\n\nNodes connected by pointers, allowing dynamic size.\n\n## Types\n- Singly Linked List\n- Doubly Linked List\n- Circular Linked List\n\n## Operations\n- Insertion: O(1) at head\n- Deletion: O(1) with pointer\n- Search: O(n)\n- Access: O(n)"
  },
  {
    title: "Stack",
    description: "LIFO (Last In First Out) data structure",
    category: "Data Structures",
    icon: "Layers",
    theory: "# Stack\n\nLast In, First Out (LIFO) principle.\n\n## Operations\n- Push: O(1)\n- Pop: O(1)\n- Peek: O(1)\n\n## Applications\n- Function call stack\n- Expression evaluation\n- Backtracking\n- Browser history"
  },
  {
    title: "Queue",
    description: "FIFO (First In First Out) data structure",
    category: "Data Structures",
    icon: "ArrowRightLeft",
    theory: "# Queue\n\nFirst In, First Out (FIFO) principle.\n\n## Types\n- Simple Queue\n- Circular Queue\n- Priority Queue\n- Deque\n\n## Operations\n- Enqueue: O(1)\n- Dequeue: O(1)\n\n## Applications\n- BFS traversal\n- Task scheduling\n- CPU scheduling"
  },
  {
    title: "Deque",
    description: "Double-ended queue allowing insertion/deletion from both ends",
    category: "Data Structures",
    icon: "ArrowLeftRight",
    theory: "# Deque\n\nDouble-ended queue with operations at both ends.\n\n## Operations\n- Insert/Delete from front: O(1)\n- Insert/Delete from rear: O(1)\n\n## Use Cases\n- Sliding window problems\n- Palindrome checking\n- Browser navigation"
  },

  // Tree Data Structures
  {
    title: "Binary Trees",
    description: "Hierarchical structure with each node having at most 2 children",
    category: "Data Structures",
    icon: "GitBranch",
    theory: "# Binary Trees\n\nHierarchical structure where each node has at most two children.\n\n## Types\n- Full Binary Tree\n- Complete Binary Tree\n- Perfect Binary Tree\n- Balanced Binary Tree\n\n## Traversals\n- Inorder (Left, Root, Right)\n- Preorder (Root, Left, Right)\n- Postorder (Left, Right, Root)\n- Level Order"
  },
  {
    title: "Binary Search Trees (BST)",
    description: "Binary tree with ordered nodes for efficient searching",
    category: "Data Structures",
    icon: "Binary",
    theory: "# Binary Search Trees\n\nLeft subtree < Root < Right subtree\n\n## Operations\n- Search: O(log n) average\n- Insertion: O(log n) average\n- Deletion: O(log n) average\n\n## Variants\n- AVL Trees\n- Red-Black Trees\n- Splay Trees"
  },
  {
    title: "Heap",
    description: "Complete binary tree satisfying heap property",
    category: "Data Structures",
    icon: "TreePine",
    theory: "# Heap\n\nComplete binary tree with heap property.\n\n## Types\n- Max Heap: Parent ≥ Children\n- Min Heap: Parent ≤ Children\n\n## Operations\n- Insert: O(log n)\n- Delete: O(log n)\n- Get Min/Max: O(1)\n\n## Applications\n- Priority Queue\n- Heap Sort\n- K largest/smallest elements"
  },
  {
    title: "Trie",
    description: "Tree for storing strings with common prefixes",
    category: "Data Structures",
    icon: "Network",
    theory: "# Trie (Prefix Tree)\n\nTree structure for efficient string operations.\n\n## Features\n- Space efficient for common prefixes\n- Fast prefix search\n\n## Operations\n- Insert: O(m) where m is key length\n- Search: O(m)\n- Delete: O(m)\n\n## Use Cases\n- Autocomplete\n- Spell checker\n- IP routing"
  },

  // Graph Data Structures
  {
    title: "Graph",
    description: "Non-linear structure with vertices connected by edges",
    category: "Data Structures",
    icon: "Network",
    theory: "# Graph\n\nSet of vertices connected by edges.\n\n## Types\n- Directed/Undirected\n- Weighted/Unweighted\n- Cyclic/Acyclic\n\n## Representations\n- Adjacency Matrix: O(V²) space\n- Adjacency List: O(V+E) space\n\n## Common Algorithms\n- BFS, DFS\n- Dijkstra, Bellman-Ford\n- Floyd-Warshall\n- Kruskal, Prim"
  },

  // Searching Algorithms
  {
    title: "Linear Search",
    description: "Sequential search through elements",
    category: "Algorithms",
    icon: "Search",
    theory: "# Linear Search\n\nSequential search from start to end.\n\n## Time Complexity\n- Best: O(1)\n- Average: O(n)\n- Worst: O(n)\n\n## Space: O(1)\n\n## Use Cases\n- Unsorted data\n- Small datasets\n- One-time search"
  },
  {
    title: "Binary Search",
    description: "Efficient search in sorted arrays",
    category: "Algorithms",
    icon: "Search",
    theory: "# Binary Search\n\nDivide and conquer on sorted arrays.\n\n## Time Complexity\n- O(log n)\n\n## Space\n- Iterative: O(1)\n- Recursive: O(log n)\n\n## Requirements\n- Data must be sorted\n\n## Variants\n- Lower bound\n- Upper bound\n- Search in rotated array"
  },

  // Sorting Algorithms
  {
    title: "Bubble Sort",
    description: "Simple comparison-based sorting",
    category: "Algorithms",
    icon: "ArrowUpDown",
    theory: "# Bubble Sort\n\nRepeatedly swap adjacent elements if they're in wrong order.\n\n## Time Complexity\n- Best: O(n)\n- Average: O(n²)\n- Worst: O(n²)\n\n## Space: O(1)\n\n## Stable: Yes"
  },
  {
    title: "Selection Sort",
    description: "Sort by repeatedly finding minimum element",
    category: "Algorithms",
    icon: "ArrowUpDown",
    theory: "# Selection Sort\n\nFind minimum and place it at beginning.\n\n## Time Complexity\n- All cases: O(n²)\n\n## Space: O(1)\n\n## Stable: No (default implementation)"
  },
  {
    title: "Insertion Sort",
    description: "Build sorted array one element at a time",
    category: "Algorithms",
    icon: "ArrowUpDown",
    theory: "# Insertion Sort\n\nInsert each element into its correct position.\n\n## Time Complexity\n- Best: O(n)\n- Average: O(n²)\n- Worst: O(n²)\n\n## Space: O(1)\n\n## Use Cases\n- Small datasets\n- Nearly sorted data\n- Online sorting"
  },
  {
    title: "Merge Sort",
    description: "Divide and conquer sorting algorithm",
    category: "Algorithms",
    icon: "GitMerge",
    theory: "# Merge Sort\n\nDivide, sort, and merge.\n\n## Time Complexity\n- All cases: O(n log n)\n\n## Space: O(n)\n\n## Stable: Yes\n\n## Use Cases\n- Large datasets\n- External sorting\n- When stability matters"
  },
  {
    title: "Quick Sort",
    description: "Efficient divide and conquer sorting",
    category: "Algorithms",
    icon: "Zap",
    theory: "# Quick Sort\n\nPick pivot, partition, and recursively sort.\n\n## Time Complexity\n- Best: O(n log n)\n- Average: O(n log n)\n- Worst: O(n²)\n\n## Space: O(log n)\n\n## In-place: Yes\n## Stable: No"
  },
  {
    title: "Heap Sort",
    description: "Sorting using heap data structure",
    category: "Algorithms",
    icon: "ArrowUpDown",
    theory: "# Heap Sort\n\nBuild heap and extract elements.\n\n## Time Complexity\n- All cases: O(n log n)\n\n## Space: O(1)\n\n## In-place: Yes\n## Stable: No"
  },

  // Hashing
  {
    title: "Hashing",
    description: "Map data to fixed-size values using hash functions",
    category: "Data Structures",
    icon: "Hash",
    theory: "# Hashing\n\nMap keys to values using hash function.\n\n## Components\n- Hash Function\n- Hash Table\n- Collision Resolution\n\n## Collision Handling\n- Chaining\n- Open Addressing\n- Double Hashing\n\n## Time Complexity\n- Average: O(1) for insert, delete, search\n- Worst: O(n)"
  },

  // Advanced Techniques
  {
    title: "Two Pointer Technique",
    description: "Use two pointers for array/list problems",
    category: "Patterns",
    icon: "Move",
    theory: "# Two Pointer Technique\n\nUse two indices to solve array problems efficiently.\n\n## Patterns\n- Opposite direction (start & end)\n- Same direction (slow & fast)\n\n## Use Cases\n- Pair sum in sorted array\n- Remove duplicates\n- Container with most water\n- Linked list cycle detection"
  },
  {
    title: "Sliding Window",
    description: "Optimize subarray/substring problems",
    category: "Patterns",
    icon: "RectangleHorizontal",
    theory: "# Sliding Window\n\nMaintain a window that slides through array.\n\n## Types\n- Fixed size window\n- Variable size window\n\n## Use Cases\n- Maximum sum subarray\n- Longest substring without repeating\n- Minimum window substring\n\n## Time: Usually O(n)"
  },
  {
    title: "Prefix Sum",
    description: "Precompute cumulative sums for range queries",
    category: "Patterns",
    icon: "Plus",
    theory: "# Prefix Sum\n\nPrecompute cumulative sums for fast range queries.\n\n## Operations\n- Build: O(n)\n- Query: O(1)\n\n## Variants\n- 1D prefix sum\n- 2D prefix sum\n- XOR prefix\n\n## Use Cases\n- Range sum queries\n- Subarray sum equals K"
  },
  {
    title: "Recursion",
    description: "Function calling itself to solve problems",
    category: "Algorithms",
    icon: "Repeat",
    theory: "# Recursion\n\nFunction that calls itself.\n\n## Components\n- Base case\n- Recursive case\n\n## Types\n- Direct recursion\n- Indirect recursion\n- Tail recursion\n\n## Use Cases\n- Tree/Graph traversal\n- Divide and conquer\n- Backtracking\n\n## Space: O(depth) for call stack"
  },
  {
    title: "Backtracking",
    description: "Try all possibilities and backtrack on failure",
    category: "Algorithms",
    icon: "Undo",
    theory: "# Backtracking\n\nTry solutions and backtrack when constraints violated.\n\n## Pattern\n1. Choose\n2. Explore\n3. Unchoose (backtrack)\n\n## Problems\n- N-Queens\n- Sudoku Solver\n- Permutations/Combinations\n- Subset Sum\n\n## Time: Usually exponential"
  },
  {
    title: "Dynamic Programming",
    description: "Optimize by storing subproblem solutions",
    category: "Algorithms",
    icon: "Database",
    theory: "# Dynamic Programming\n\nBreak into overlapping subproblems and store results.\n\n## Approaches\n- Top-down (Memoization)\n- Bottom-up (Tabulation)\n\n## Steps\n1. Define state\n2. Write recurrence\n3. Add base cases\n4. Decide order of computation\n\n## Classic Problems\n- Fibonacci\n- Knapsack\n- LCS, LIS\n- Matrix Chain Multiplication"
  },
  {
    title: "Greedy Algorithm",
    description: "Make locally optimal choices at each step",
    category: "Algorithms",
    icon: "TrendingUp",
    theory: "# Greedy Algorithm\n\nMake locally optimal choice at each step.\n\n## When to Use\n- Optimal substructure\n- Greedy choice property\n\n## Problems\n- Activity Selection\n- Huffman Coding\n- Fractional Knapsack\n- Job Sequencing\n- Dijkstra's Algorithm\n\n## Note: Doesn't always give optimal solution"
  },
  {
    title: "Bit Manipulation",
    description: "Operations on binary representations",
    category: "Algorithms",
    icon: "Binary",
    theory: "# Bit Manipulation\n\nOperations on bits of numbers.\n\n## Common Operations\n- AND, OR, XOR, NOT\n- Left shift (<<)\n- Right shift (>>)\n\n## Tricks\n- Check if power of 2: n & (n-1) == 0\n- Toggle bit: x ^ (1 << i)\n- Count set bits\n\n## Use Cases\n- Space optimization\n- Fast operations\n- Subset generation"
  },
];
