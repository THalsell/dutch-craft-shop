export const PRODUCT_VARIANTS_QUERY = /* GraphQL */ `
  query ProductVariants($handle: String!) {
    product(handle: $handle) {
      variants(first: 100) {
        nodes {
          id
          title
          availableForSale
        }
      }
    }
  }
`;

export const CATALOG_QUERY = /* GraphQL */ `
  query Catalog {
    products(first: 100) {
      nodes {
        handle
        title
        description
        tags
        images(first: 5) {
          nodes {
            url
            altText
          }
        }
        collections(first: 5) {
          nodes {
            handle
            title
          }
        }
        variants(first: 50) {
          nodes {
            title
            price {
              amount
            }
            availableForSale
            selectedOptions {
              name
              value
            }
          }
        }
      }
    }
    collections(first: 50) {
      nodes {
        handle
        title
        description
      }
    }
  }
`;
