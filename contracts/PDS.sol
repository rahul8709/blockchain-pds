// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract PDS {
    address public admin;

    enum Role { None, Admin, Shop, Beneficiary }

    struct Beneficiary {
        address addr;
        uint256 entitlement; // e.g., kg of grain per month
        bool exists;
    }

    struct Shop {
        address addr;
        string name;
        bool exists;
    }

    struct Distribution {
        uint256 id;
        address shop;
        address beneficiary;
        uint256 quantity;
        uint256 timestamp;
        string item;
    }

    mapping(address => Role) public roles;
    mapping(address => Beneficiary) public beneficiaries;
    mapping(address => Shop) public shops;
    Distribution[] public distributions;

    event BeneficiaryRegistered(address indexed beneficiary, uint256 entitlement);
    event ShopRegistered(address indexed shop, string name);
    event Distributed(
        uint256 indexed id,
        address indexed shop,
        address indexed beneficiary,
        uint256 quantity,
        string item,
        uint256 timestamp
    );

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin");
        _;
    }

    modifier onlyShop() {
        require(roles[msg.sender] == Role.Shop, "Only shop");
        _;
    }

    constructor() {
        admin = msg.sender;
        roles[admin] = Role.Admin;
    }

    function registerBeneficiary(address _b, uint256 _entitlement) external onlyAdmin {
        require(!beneficiaries[_b].exists, "Already registered");
        beneficiaries[_b] = Beneficiary({addr: _b, entitlement: _entitlement, exists: true});
        roles[_b] = Role.Beneficiary;
        emit BeneficiaryRegistered(_b, _entitlement);
    }

    function registerShop(address _s, string calldata _name) external onlyAdmin {
        require(!shops[_s].exists, "Already registered");
        shops[_s] = Shop({addr: _s, name: _name, exists: true});
        roles[_s] = Role.Shop;
        emit ShopRegistered(_s, _name);
    }

    function distribute(address _beneficiary, uint256 _quantity, string calldata _item) external onlyShop {
        require(beneficiaries[_beneficiary].exists, "Beneficiary not found");
        uint256 id = distributions.length;
        distributions.push(
            Distribution({
                id: id,
                shop: msg.sender,
                beneficiary: _beneficiary,
                quantity: _quantity,
                timestamp: block.timestamp,
                item: _item
            })
        );
        emit Distributed(id, msg.sender, _beneficiary, _quantity, _item, block.timestamp);
    }

    function getDistributionsCount() external view returns (uint256) {
        return distributions.length;
    }

    function getDistribution(uint256 index) external view returns (
        uint256 id,
        address shop,
        address beneficiary,
        uint256 quantity,
        uint256 timestamp,
        string memory item
    ) {
        Distribution storage d = distributions[index];
        return (d.id, d.shop, d.beneficiary, d.quantity, d.timestamp, d.item);
    }
}
