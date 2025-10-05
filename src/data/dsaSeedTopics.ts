export const dsaSeedTopics = [
  // Logic Building & Analysis
  {
    title: "Logic Building",
    description: "Foundation for programming and problem-solving",
    category: "Fundamentals",
    icon: "Lightbulb",
    theory: "# Logic Building\n\nDevelop systematic thinking and problem-solving skills.\n\n## Core Skills\n- Breaking problems into steps\n- Pattern recognition\n- Conditional logic\n- Loop constructs\n\n## Practice Areas\n- Basic math operations\n- Pattern printing\n- Number manipulation\n- Conditional statements"
  },
  {
    title: "Complexity Analysis",
    description: "Time and space complexity of algorithms",
    category: "Fundamentals",
    icon: "Activity",
    theory: "# Complexity Analysis\n\nAnalyze algorithm efficiency.\n\n## Time Complexity\n- O(1) - Constant\n- O(log n) - Logarithmic\n- O(n) - Linear\n- O(n log n) - Linearithmic\n- O(n²) - Quadratic\n- O(2^n) - Exponential\n\n## Space Complexity\n- Auxiliary space\n- Input space\n- Total space\n\n## Best, Average, Worst Cases"
  },
  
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
    icon: "Grid2x2",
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
  
  // Advanced Data Structures
  {
    title: "Segment Tree",
    description: "Tree for range queries and updates",
    category: "Advanced",
    icon: "TreePine",
    theory: "# Segment Tree\n\nTree structure for efficient range queries.\n\n## Operations\n- Build: O(n)\n- Query: O(log n)\n- Update: O(log n)\n\n## Use Cases\n- Range sum/min/max queries\n- Range updates\n- When both queries and updates are frequent"
  },
  {
    title: "Fenwick Tree (BIT)",
    description: "Binary Indexed Tree for prefix operations",
    category: "Advanced",
    icon: "Binary",
    theory: "# Fenwick Tree\n\nEfficient structure for prefix sum operations.\n\n## Operations\n- Update: O(log n)\n- Prefix sum: O(log n)\n\n## Advantages\n- Less space than segment tree\n- Easier to implement\n- Fast operations\n\n## Use Cases\n- Frequency counting\n- Inversion counting\n- Range sum queries"
  },
  {
    title: "Disjoint Set Union (DSU)",
    description: "Union-Find data structure for set operations",
    category: "Advanced",
    icon: "Combine",
    theory: "# Disjoint Set Union\n\nTrack elements in disjoint sets.\n\n## Operations\n- Find: O(α(n)) ≈ O(1)\n- Union: O(α(n)) ≈ O(1)\n\n## Optimizations\n- Path compression\n- Union by rank/size\n\n## Applications\n- Kruskal's MST\n- Cycle detection\n- Connected components\n- Dynamic connectivity"
  },
  {
    title: "Suffix Array & Tree",
    description: "String data structures for pattern matching",
    category: "Advanced",
    icon: "FileText",
    theory: "# Suffix Array\n\nSorted array of all suffixes.\n\n## Time Complexity\n- Build: O(n log n)\n- Search: O(m log n)\n\n## Applications\n- Pattern matching\n- Longest common substring\n- Longest repeated substring\n\n## Suffix Tree\n- Faster but more memory\n- O(n) construction with Ukkonen"
  },
  
  // Graph Algorithms
  {
    title: "BFS & DFS",
    description: "Graph traversal algorithms",
    category: "Graph Algorithms",
    icon: "Network",
    theory: "# BFS & DFS\n\n## Breadth-First Search\n- Level-order traversal\n- Shortest path (unweighted)\n- Time: O(V + E)\n- Space: O(V)\n\n## Depth-First Search\n- Explore as far as possible\n- Backtracking\n- Time: O(V + E)\n- Space: O(V)\n\n## Applications\n- Connectivity\n- Cycle detection\n- Topological sort"
  },
  {
    title: "Shortest Path Algorithms",
    description: "Find shortest paths in graphs",
    category: "Graph Algorithms",
    icon: "Route",
    theory: "# Shortest Path\n\n## Dijkstra's Algorithm\n- Single source, non-negative weights\n- Time: O((V + E) log V)\n\n## Bellman-Ford\n- Handles negative weights\n- Detects negative cycles\n- Time: O(VE)\n\n## Floyd-Warshall\n- All pairs shortest path\n- Time: O(V³)"
  },
  {
    title: "Minimum Spanning Tree",
    description: "Connect all vertices with minimum total edge weight",
    category: "Graph Algorithms",
    icon: "TreeDeciduous",
    theory: "# Minimum Spanning Tree\n\n## Kruskal's Algorithm\n- Sort edges, use DSU\n- Time: O(E log E)\n\n## Prim's Algorithm\n- Grow tree from start vertex\n- Time: O(E log V)\n\n## Applications\n- Network design\n- Clustering\n- Approximation algorithms"
  },
  {
    title: "Topological Sort",
    description: "Linear ordering of vertices in DAG",
    category: "Graph Algorithms",
    icon: "ArrowDownUp",
    theory: "# Topological Sort\n\nLinear ordering of directed acyclic graph.\n\n## Algorithms\n- DFS-based: O(V + E)\n- Kahn's (BFS): O(V + E)\n\n## Applications\n- Task scheduling\n- Build systems\n- Course prerequisites\n- Dependency resolution"
  },
  {
    title: "Strongly Connected Components",
    description: "Find maximal strongly connected subgraphs",
    category: "Graph Algorithms",
    icon: "GitCommitHorizontal",
    theory: "# Strongly Connected Components\n\n## Kosaraju's Algorithm\n1. DFS on original graph\n2. DFS on transposed graph\n- Time: O(V + E)\n\n## Tarjan's Algorithm\n- One DFS pass\n- Time: O(V + E)\n\n## Applications\n- Social network analysis\n- Deadlock detection"
  },
  
  // String Algorithms
  {
    title: "Pattern Matching",
    description: "Search for patterns in strings",
    category: "String Algorithms",
    icon: "Search",
    theory: "# Pattern Matching\n\n## Naive: O(nm)\n\n## KMP Algorithm\n- Preprocess pattern\n- Time: O(n + m)\n\n## Rabin-Karp\n- Rolling hash\n- Time: O(n + m) average\n\n## Boyer-Moore\n- Skip characters\n- Fast in practice"
  },
  {
    title: "String Hashing",
    description: "Hash functions for string comparison",
    category: "String Algorithms",
    icon: "Hash",
    theory: "# String Hashing\n\nConvert strings to numeric values.\n\n## Polynomial Rolling Hash\n- hash = s[0]*p^0 + s[1]*p^1 + ...\n- Choose prime p and mod\n\n## Applications\n- Fast string comparison\n- Pattern matching\n- Rabin-Karp\n\n## Collision Handling\n- Use multiple hash functions\n- Choose large prime modulo"
  },
  {
    title: "Manacher's Algorithm",
    description: "Find all palindromic substrings in linear time",
    category: "String Algorithms",
    icon: "FlipHorizontal",
    theory: "# Manacher's Algorithm\n\nFind longest palindrome in O(n).\n\n## Approach\n- Transform string with delimiters\n- Use symmetry property\n- Expand around centers\n\n## Time: O(n)\n## Space: O(n)\n\n## Applications\n- Longest palindromic substring\n- Count palindromes"
  },
  
  // Advanced Algorithms
  {
    title: "Divide and Conquer",
    description: "Break problem into subproblems",
    category: "Algorithm Paradigms",
    icon: "Split",
    theory: "# Divide and Conquer\n\nBreak into subproblems, solve, combine.\n\n## Steps\n1. Divide into subproblems\n2. Conquer recursively\n3. Combine solutions\n\n## Examples\n- Merge sort\n- Quick sort\n- Binary search\n- Strassen's matrix multiplication\n\n## Complexity\nMaster theorem for analysis"
  },
  {
    title: "Sliding Window Maximum",
    description: "Find maximum in all windows of size k",
    category: "Patterns",
    icon: "Maximize",
    theory: "# Sliding Window Maximum\n\nFind max in all k-size windows.\n\n## Approach\n- Use deque\n- Maintain decreasing order\n- Remove out-of-window elements\n\n## Time: O(n)\n## Space: O(k)\n\n## Applications\n- Stock span problem\n- Histogram problems"
  },
  {
    title: "Binary Lifting",
    description: "Jump pointers for tree queries",
    category: "Advanced",
    icon: "ArrowBigUp",
    theory: "# Binary Lifting\n\nPreprocess tree for LCA queries.\n\n## Preprocessing\n- Store 2^i-th ancestors\n- Time: O(n log n)\n- Space: O(n log n)\n\n## Query\n- LCA in O(log n)\n- Kth ancestor in O(log n)\n\n## Applications\n- Lowest Common Ancestor\n- Distance between nodes"
  },
  {
    title: "Meet in the Middle",
    description: "Split search space in half",
    category: "Algorithm Paradigms",
    icon: "ArrowLeftRight",
    theory: "# Meet in the Middle\n\nSplit search space, meet in middle.\n\n## Approach\n1. Generate all solutions for half\n2. Generate solutions for other half\n3. Combine results\n\n## Complexity\nO(2^(n/2)) instead of O(2^n)\n\n## Applications\n- Subset sum\n- 4-sum problem"
  },
];
