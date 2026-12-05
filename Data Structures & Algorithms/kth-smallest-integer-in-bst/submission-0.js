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
     * @param {number} k
     * @return {number}
     */
    traverse(root, res) {
        if (!root) return;

        this.traverse(root.left,res);
        res.push(root.val);
        this.traverse(root.right,res);
    }

    kthSmallest(root, k) {
        let res = [];

        this.traverse(root, res);

        return res[k - 1];
    }
}
