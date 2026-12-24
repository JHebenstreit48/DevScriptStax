import type { Subpage } from '@/types/navigation';

const Advanced: Subpage = {
  name: "Advanced",
  subpages: [
    {
      name: "Data Model",
      subpages: [
        {
          name: "Dunder Methods",
          path: "/languages/python/advanced/data-model/dunder-methods"
        },
        {
          name: "Iterators & Generators",
          path: "/languages/python/advanced/data-model/iterators-and-generators"
        }
      ]
    },
    {
      name: "Typing",
      subpages: [
        {
          name: "Generics & Protocols",
          path: "/languages/python/advanced/typing/generics-and-protocols"
        },
        {
          name: "Type Narrowing & TypedDict",
          path: "/languages/python/advanced/typing/narrowing-and-typeddict"
        }
      ]
    },
    {
      name: "Concurrency",
      subpages: [
        {
          name: "Multithreading",
          path: "/languages/python/advanced/concurrency/multithreading"
        },
        {
          name: "Multiprocessing",
          path: "/languages/python/advanced/concurrency/multiprocessing"
        },
        {
          name: "Async/Await & Asyncio",
          path: "/languages/python/advanced/concurrency/async-await-and-asyncio"
        }
      ]
    },
    {
      name: "Web & APIs",
      subpages: [
        {
          name: "API Requests",
          path: "/languages/python/advanced/web-and-apis/api-requests"
        },
        {
          name: "Web Scraping",
          path: "/languages/python/advanced/web-and-apis/web-scraping"
        }
      ]
    },
    {
      name: "Performance",
      subpages: [
        {
          name: "Optimization",
          path: "/languages/python/advanced/performance/optimization"
        },
        {
          name: "Profiling",
          path: "/languages/python/advanced/performance/profiling"
        },
        {
          name: "Memory Management",
          path: "/languages/python/advanced/performance/memory"
        }
      ]
    },
    {
      name: "Metaprogramming",
      subpages: [
        {
          name: "Decorators & Descriptors",
          path: "/languages/python/advanced/metaprogramming/decorators-and-descriptors"
        },
        {
          name: "Metaclasses",
          path: "/languages/python/advanced/metaprogramming/metaclasses"
        }
      ]
    },
    {
      name: "Packaging",
      subpages: [
        {
          name: "Distributions",
          path: "/languages/python/advanced/packaging/distributions"
        },
        {
          name: "Publishing",
          path: "/languages/python/advanced/packaging/publishing"
        }
      ]
    }
  ]
};

export default Advanced;