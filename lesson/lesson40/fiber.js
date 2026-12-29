// Fiber 遍历：DFS + 链表，不用递归 避免一次把调用栈走完 因此fiber打断再继续
// 有子节点就往下 → 没有子就 completeWork → 没有兄弟就回到父节点再 complete

function createFiber(name) {
  return {
    name,
    child: null,
    sibling: null,
    return: null,
  };
}

// App
// ├── A
// │   ├── C
// │   └── D
// └── B
function buildTree() {
  const app = createFiber("App");
  const a = createFiber("A");
  const b = createFiber("B");
  const c = createFiber("C");
  const d = createFiber("D");

  app.child = a; // app两个儿子a b
  a.return = app;
  a.sibling = b;
  b.return = app;

  a.child = c; // a两个儿子c d
  c.return = a;
  c.sibling = d;
  d.return = a;

  return app;
}

function beginWork(fiber) {
  console.log("begin   ", fiber.name);
}

function completeWork(fiber) {
  console.log("complete", fiber.name);
}

// 一次只处理一个 fiber，return「下一个要处理的节点」
function performUnitOfWork(fiber) {
  beginWork(fiber);

  // 1. 有子节点
  if (fiber.child) {
    return fiber.child;
  }

  // 2. 没有子节点
  let current = fiber;
  while (current) {
    completeWork(current);

    if (current.sibling) {
      return current.sibling;
    }

    current = current.return; // 看有无父节点，有则把父节点当作下一圈的 complete 对象
  }

  return null; // 整棵树结束
}

function workLoop(root) {
  let unit = root;
  while (unit) {
    //驱动整颗fiber树 每次处理一个节点 拿到下一个需要处理的节点 直到整棵树结束
    unit = performUnitOfWork(unit);
  }
}

workLoop(buildTree());
