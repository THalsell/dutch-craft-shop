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
