export interface Problem {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  leetcodeUrl: string;
}

export interface DSATopic {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  theory: string;
  problems: Problem[];
}

export const dsaTopics: DSATopic[] = [
  {
    id: "arrays",
    title: "Arrays",
    description: "Master array manipulation and algorithms",
    category: "Data Structures",
    icon: "LayoutGrid",
    theory: `
      <h2>What are Arrays?</h2>
      <p>An array is a collection of elements stored at contiguous memory locations. It is one of the most fundamental data structures in computer science.</p>
      
      <h3>Key Characteristics:</h3>
      <ul>
        <li><strong>Fixed Size:</strong> Arrays have a predetermined size that cannot be changed</li>
        <li><strong>Indexed Access:</strong> Elements can be accessed directly using their index (O(1) time)</li>
        <li><strong>Contiguous Memory:</strong> Elements are stored in consecutive memory locations</li>
        <li><strong>Same Data Type:</strong> All elements must be of the same type</li>
      </ul>

      <h3>Time Complexities:</h3>
      <ul>
        <li>Access: O(1)</li>
        <li>Search: O(n)</li>
        <li>Insertion: O(n)</li>
        <li>Deletion: O(n)</li>
      </ul>

      <h3>Common Techniques:</h3>
      <ul>
        <li>Two Pointers</li>
        <li>Sliding Window</li>
        <li>Kadane's Algorithm</li>
        <li>Prefix Sum</li>
      </ul>
    `,
    problems: [
      { id: "1", title: "Two Sum", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/two-sum/" },
      { id: "121", title: "Best Time to Buy and Sell Stock", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
      { id: "53", title: "Maximum Subarray", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/maximum-subarray/" },
      { id: "15", title: "3Sum", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/3sum/" },
      { id: "42", title: "Trapping Rain Water", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/trapping-rain-water/" },
    ]
  },
  {
    id: "strings",
    title: "Strings",
    description: "String manipulation and pattern matching",
    category: "Data Structures",
    icon: "Type",
    theory: `
      <h2>What are Strings?</h2>
      <p>A string is a sequence of characters. In most programming languages, strings are immutable arrays of characters.</p>
      
      <h3>Key Characteristics:</h3>
      <ul>
        <li><strong>Immutability:</strong> In many languages, strings cannot be modified after creation</li>
        <li><strong>Sequential Access:</strong> Characters can be accessed by index</li>
        <li><strong>Various Encodings:</strong> ASCII, Unicode, UTF-8, etc.</li>
      </ul>

      <h3>Common Operations:</h3>
      <ul>
        <li>Concatenation: O(n)</li>
        <li>Substring: O(n)</li>
        <li>Search: O(n*m) or O(n) with KMP</li>
        <li>Comparison: O(n)</li>
      </ul>

      <h3>Common Patterns:</h3>
      <ul>
        <li>Two Pointers</li>
        <li>Sliding Window</li>
        <li>Pattern Matching (KMP, Rabin-Karp)</li>
        <li>Palindrome Checking</li>
      </ul>
    `,
    problems: [
      { id: "125", title: "Valid Palindrome", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/valid-palindrome/" },
      { id: "3", title: "Longest Substring Without Repeating Characters", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { id: "5", title: "Longest Palindromic Substring", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/longest-palindromic-substring/" },
      { id: "76", title: "Minimum Window Substring", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/minimum-window-substring/" },
    ]
  },
  {
    id: "linked-lists",
    title: "Linked Lists",
    description: "Understanding node-based data structures",
    category: "Data Structures",
    icon: "Link",
    theory: `
      <h2>What are Linked Lists?</h2>
      <p>A linked list is a linear data structure where elements are stored in nodes. Each node contains data and a reference (link) to the next node.</p>
      
      <h3>Types of Linked Lists:</h3>
      <ul>
        <li><strong>Singly Linked List:</strong> Each node points to the next node</li>
        <li><strong>Doubly Linked List:</strong> Each node points to both next and previous nodes</li>
        <li><strong>Circular Linked List:</strong> Last node points back to the first node</li>
      </ul>

      <h3>Time Complexities:</h3>
      <ul>
        <li>Access: O(n)</li>
        <li>Search: O(n)</li>
        <li>Insertion: O(1) at head, O(n) elsewhere</li>
        <li>Deletion: O(1) at head, O(n) elsewhere</li>
      </ul>

      <h3>Common Techniques:</h3>
      <ul>
        <li>Fast and Slow Pointers</li>
        <li>Reversal</li>
        <li>Cycle Detection</li>
        <li>Merge Operations</li>
      </ul>
    `,
    problems: [
      { id: "206", title: "Reverse Linked List", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/reverse-linked-list/" },
      { id: "141", title: "Linked List Cycle", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/linked-list-cycle/" },
      { id: "21", title: "Merge Two Sorted Lists", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { id: "19", title: "Remove Nth Node From End of List", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
      { id: "23", title: "Merge k Sorted Lists", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/merge-k-sorted-lists/" },
    ]
  },
  {
    id: "stacks",
    title: "Stacks",
    description: "LIFO data structure implementation",
    category: "Data Structures",
    icon: "Layers",
    theory: `
      <h2>What are Stacks?</h2>
      <p>A stack is a linear data structure that follows the Last-In-First-Out (LIFO) principle. The last element added is the first one to be removed.</p>
      
      <h3>Key Operations:</h3>
      <ul>
        <li><strong>Push:</strong> Add an element to the top - O(1)</li>
        <li><strong>Pop:</strong> Remove the top element - O(1)</li>
        <li><strong>Peek/Top:</strong> View the top element - O(1)</li>
        <li><strong>isEmpty:</strong> Check if stack is empty - O(1)</li>
      </ul>

      <h3>Applications:</h3>
      <ul>
        <li>Function call management (Call Stack)</li>
        <li>Expression evaluation</li>
        <li>Undo/Redo operations</li>
        <li>Backtracking algorithms</li>
        <li>Browser history</li>
      </ul>

      <h3>Implementation:</h3>
      <p>Can be implemented using arrays or linked lists.</p>
    `,
    problems: [
      { id: "20", title: "Valid Parentheses", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/valid-parentheses/" },
      { id: "155", title: "Min Stack", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/min-stack/" },
      { id: "150", title: "Evaluate Reverse Polish Notation", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/evaluate-reverse-polish-notation/" },
      { id: "84", title: "Largest Rectangle in Histogram", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/largest-rectangle-in-histogram/" },
    ]
  },
  {
    id: "trees",
    title: "Trees",
    description: "Hierarchical data structure fundamentals",
    category: "Data Structures",
    icon: "GitBranch",
    theory: `
      <h2>What are Trees?</h2>
      <p>A tree is a hierarchical data structure consisting of nodes connected by edges. It has a root node and each node can have zero or more child nodes.</p>
      
      <h3>Types of Trees:</h3>
      <ul>
        <li><strong>Binary Tree:</strong> Each node has at most 2 children</li>
        <li><strong>Binary Search Tree (BST):</strong> Left child < parent < right child</li>
        <li><strong>AVL Tree:</strong> Self-balancing BST</li>
        <li><strong>Red-Black Tree:</strong> Self-balancing BST with color properties</li>
        <li><strong>B-Tree:</strong> Multi-way tree used in databases</li>
      </ul>

      <h3>Tree Traversals:</h3>
      <ul>
        <li><strong>Inorder:</strong> Left → Root → Right</li>
        <li><strong>Preorder:</strong> Root → Left → Right</li>
        <li><strong>Postorder:</strong> Left → Right → Root</li>
        <li><strong>Level Order:</strong> Breadth-first traversal</li>
      </ul>

      <h3>Time Complexities (BST):</h3>
      <ul>
        <li>Search: O(log n) average, O(n) worst</li>
        <li>Insertion: O(log n) average, O(n) worst</li>
        <li>Deletion: O(log n) average, O(n) worst</li>
      </ul>
    `,
    problems: [
      { id: "104", title: "Maximum Depth of Binary Tree", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
      { id: "100", title: "Same Tree", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/same-tree/" },
      { id: "102", title: "Binary Tree Level Order Traversal", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { id: "98", title: "Validate Binary Search Tree", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/validate-binary-search-tree/" },
      { id: "124", title: "Binary Tree Maximum Path Sum", difficulty: "Hard", leetcodeUrl: "https://leetcode.com/problems/binary-tree-maximum-path-sum/" },
    ]
  },
  {
    id: "graphs",
    title: "Graphs",
    description: "Complex networks and relationships",
    category: "Data Structures",
    icon: "Network",
    theory: `
      <h2>What are Graphs?</h2>
      <p>A graph is a non-linear data structure consisting of vertices (nodes) and edges that connect pairs of vertices.</p>
      
      <h3>Types of Graphs:</h3>
      <ul>
        <li><strong>Directed Graph (Digraph):</strong> Edges have direction</li>
        <li><strong>Undirected Graph:</strong> Edges have no direction</li>
        <li><strong>Weighted Graph:</strong> Edges have weights/costs</li>
        <li><strong>Cyclic/Acyclic:</strong> Contains cycles or not</li>
      </ul>

      <h3>Graph Representations:</h3>
      <ul>
        <li><strong>Adjacency Matrix:</strong> 2D array representation</li>
        <li><strong>Adjacency List:</strong> Array of lists representation</li>
        <li><strong>Edge List:</strong> List of edges</li>
      </ul>

      <h3>Common Algorithms:</h3>
      <ul>
        <li><strong>DFS:</strong> Depth-First Search</li>
        <li><strong>BFS:</strong> Breadth-First Search</li>
        <li><strong>Dijkstra's:</strong> Shortest path</li>
        <li><strong>Bellman-Ford:</strong> Shortest path with negative weights</li>
        <li><strong>Floyd-Warshall:</strong> All pairs shortest path</li>
        <li><strong>Kruskal's/Prim's:</strong> Minimum spanning tree</li>
      </ul>
    `,
    problems: [
      { id: "200", title: "Number of Islands", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/number-of-islands/" },
      { id: "133", title: "Clone Graph", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/clone-graph/" },
      { id: "207", title: "Course Schedule", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/course-schedule/" },
      { id: "417", title: "Pacific Atlantic Water Flow", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/pacific-atlantic-water-flow/" },
    ]
  },
  {
    id: "dynamic-programming",
    title: "Dynamic Programming",
    description: "Optimization through memoization",
    category: "Algorithms",
    icon: "Zap",
    theory: `
      <h2>What is Dynamic Programming?</h2>
      <p>Dynamic Programming (DP) is an algorithmic technique for solving optimization problems by breaking them down into simpler subproblems and storing the results to avoid redundant calculations.</p>
      
      <h3>Key Concepts:</h3>
      <ul>
        <li><strong>Optimal Substructure:</strong> Solution to problem can be constructed from solutions to subproblems</li>
        <li><strong>Overlapping Subproblems:</strong> Same subproblems are solved multiple times</li>
        <li><strong>Memoization:</strong> Top-down approach with caching</li>
        <li><strong>Tabulation:</strong> Bottom-up approach with array/table</li>
      </ul>

      <h3>Common Patterns:</h3>
      <ul>
        <li>0/1 Knapsack</li>
        <li>Unbounded Knapsack</li>
        <li>Fibonacci Sequence</li>
        <li>Longest Common Subsequence</li>
        <li>Longest Increasing Subsequence</li>
        <li>Matrix Chain Multiplication</li>
        <li>Coin Change</li>
      </ul>

      <h3>When to Use DP:</h3>
      <ul>
        <li>Problem asks for optimization (min/max)</li>
        <li>Problem asks for counting total ways</li>
        <li>Problem involves making choices at each step</li>
      </ul>
    `,
    problems: [
      { id: "70", title: "Climbing Stairs", difficulty: "Easy", leetcodeUrl: "https://leetcode.com/problems/climbing-stairs/" },
      { id: "198", title: "House Robber", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/house-robber/" },
      { id: "322", title: "Coin Change", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/coin-change/" },
      { id: "300", title: "Longest Increasing Subsequence", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { id: "72", title: "Edit Distance", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/edit-distance/" },
    ]
  },
  {
    id: "sorting",
    title: "Sorting Algorithms",
    description: "Arrange data in order",
    category: "Algorithms",
    icon: "ArrowUpDown",
    theory: `
      <h2>What is Sorting?</h2>
      <p>Sorting is the process of arranging elements in a specific order (ascending or descending).</p>
      
      <h3>Common Sorting Algorithms:</h3>
      <ul>
        <li><strong>Bubble Sort:</strong> O(n²) - Simple comparison-based</li>
        <li><strong>Selection Sort:</strong> O(n²) - Select minimum and swap</li>
        <li><strong>Insertion Sort:</strong> O(n²) - Insert elements in sorted portion</li>
        <li><strong>Merge Sort:</strong> O(n log n) - Divide and conquer</li>
        <li><strong>Quick Sort:</strong> O(n log n) avg - Partition-based</li>
        <li><strong>Heap Sort:</strong> O(n log n) - Binary heap-based</li>
        <li><strong>Counting Sort:</strong> O(n+k) - Non-comparison based</li>
        <li><strong>Radix Sort:</strong> O(d*(n+k)) - Digit by digit</li>
      </ul>

      <h3>Stability:</h3>
      <p>A sorting algorithm is stable if it maintains the relative order of equal elements.</p>
      <ul>
        <li><strong>Stable:</strong> Merge Sort, Insertion Sort, Bubble Sort</li>
        <li><strong>Unstable:</strong> Quick Sort, Heap Sort, Selection Sort</li>
      </ul>

      <h3>In-place Sorting:</h3>
      <p>Algorithms that sort without requiring extra space proportional to input size.</p>
    `,
    problems: [
      { id: "912", title: "Sort an Array", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/sort-an-array/" },
      { id: "75", title: "Sort Colors", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/sort-colors/" },
      { id: "148", title: "Sort List", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/sort-list/" },
      { id: "56", title: "Merge Intervals", difficulty: "Medium", leetcodeUrl: "https://leetcode.com/problems/merge-intervals/" },
    ]
  },
];
