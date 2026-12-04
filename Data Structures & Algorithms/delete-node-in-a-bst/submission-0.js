/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} key
     * @return {TreeNode}
     */
    deleteNode(root, key) {
        if (!root) return root;

        if (key > root.val) {
            root.right = this.deleteNode(root.right, key);
        } else if (key < root.val) {
            root.left = this.deleteNode(root.left, key);
        } else {
            if (!root.left) return root.right;
            if (!root.right) return root.left;

            let curr = this.findMinValueNode(root.right);
            curr.left = root.left
            let res=root.right
            root=null
            return res
        }
        return root
    }

    findMinValueNode(root) {
        let curr = root;
        while (curr && curr.left) {
            curr = curr.left;
        }
        return curr;
    }
}
