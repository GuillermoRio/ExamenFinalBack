import { IResolvers } from "@graphql-tools/utils";

export const resolvers: IResolvers = {
    
    Query: {
        status: () => 'Servidor GraphQL funcionando correctamente.',
    },
};
