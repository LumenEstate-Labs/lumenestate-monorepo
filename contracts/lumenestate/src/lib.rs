#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, Map, String, Symbol};

/// On-chain property record
#[contracttype]
#[derive(Clone)]
pub struct Property {
    pub id: u64,
    pub owner: Address,
    pub title: String,
    pub price_xlm: i128,
    pub listed: bool,
}

/// Storage keys
#[contracttype]
pub enum DataKey {
    Property(u64),
    NextId,
}

#[contract]
pub struct LumenEstateContract;

#[contractimpl]
impl LumenEstateContract {
    /// List a new property
    pub fn list_property(
        env: Env,
        owner: Address,
        title: String,
        price_xlm: i128,
    ) -> u64 {
        owner.require_auth();

        let id: u64 = env
            .storage()
            .instance()
            .get(&DataKey::NextId)
            .unwrap_or(0u64);

        let property = Property {
            id,
            owner,
            title,
            price_xlm,
            listed: true,
        };

        env.storage()
            .persistent()
            .set(&DataKey::Property(id), &property);
        env.storage()
            .instance()
            .set(&DataKey::NextId, &(id + 1));

        id
    }

    /// Get a property by id
    pub fn get_property(env: Env, id: u64) -> Property {
        env.storage()
            .persistent()
            .get(&DataKey::Property(id))
            .expect("property not found")
    }

    /// Transfer ownership
    pub fn transfer(env: Env, id: u64, new_owner: Address) {
        let mut property: Property = env
            .storage()
            .persistent()
            .get(&DataKey::Property(id))
            .expect("property not found");

        property.owner.require_auth();
        property.owner = new_owner;

        env.storage()
            .persistent()
            .set(&DataKey::Property(id), &property);
    }

    /// Delist a property
    pub fn delist(env: Env, id: u64) {
        let mut property: Property = env
            .storage()
            .persistent()
            .get(&DataKey::Property(id))
            .expect("property not found");

        property.owner.require_auth();
        property.listed = false;

        env.storage()
            .persistent()
            .set(&DataKey::Property(id), &property);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use soroban_sdk::{testutils::Address as _, Env, String};

    #[test]
    fn test_list_and_get() {
        let env = Env::default();
        env.mock_all_auths();
        let contract_id = env.register_contract(None, LumenEstateContract);
        let client = LumenEstateContractClient::new(&env, &contract_id);

        let owner = Address::generate(&env);
        let title = String::from_str(&env, "Ocean View Villa");
        let id = client.list_property(&owner, &title, &500_000_0000000i128);

        let prop = client.get_property(&id);
        assert_eq!(prop.id, 0);
        assert!(prop.listed);
    }
}
