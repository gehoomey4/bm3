// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract BMContract is Ownable {
    event BMSent(address indexed user, uint256 amount);

    constructor() Ownable(msg.sender) {}

    function sendBM() public payable {
        require(msg.value > 0, "BM must be > 0");
        emit BMSent(msg.sender, msg.value);
    }

    function withdraw() public onlyOwner {
        (bool success, ) = owner().call{value: address(this).balance}("");
        require(success, "Failed to send Ether");
    }
}
