import mongoose from 'mongoose';
declare const Message: mongoose.Model<{
    userId?: string | null;
    content?: string | null;
    timestamp?: string | null;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    userId?: string | null;
    content?: string | null;
    timestamp?: string | null;
}, {}, mongoose.DefaultSchemaOptions> & {
    userId?: string | null;
    content?: string | null;
    timestamp?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    userId?: string | null;
    content?: string | null;
    timestamp?: string | null;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    userId?: string | null;
    content?: string | null;
    timestamp?: string | null;
}>, {}, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & mongoose.FlatRecord<{
    userId?: string | null;
    content?: string | null;
    timestamp?: string | null;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
declare const User: mongoose.Model<{
    contentElaborate: mongoose.Types.DocumentArray<{
        content?: string | null;
        timestamp?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        content?: string | null;
        timestamp?: string | null;
    }> & {
        content?: string | null;
        timestamp?: string | null;
    }>;
    userId?: string | null;
    username?: string | null;
    password?: string | null;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    contentElaborate: mongoose.Types.DocumentArray<{
        content?: string | null;
        timestamp?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        content?: string | null;
        timestamp?: string | null;
    }> & {
        content?: string | null;
        timestamp?: string | null;
    }>;
    userId?: string | null;
    username?: string | null;
    password?: string | null;
}, {}, mongoose.DefaultSchemaOptions> & {
    contentElaborate: mongoose.Types.DocumentArray<{
        content?: string | null;
        timestamp?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        content?: string | null;
        timestamp?: string | null;
    }> & {
        content?: string | null;
        timestamp?: string | null;
    }>;
    userId?: string | null;
    username?: string | null;
    password?: string | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    contentElaborate: mongoose.Types.DocumentArray<{
        content?: string | null;
        timestamp?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        content?: string | null;
        timestamp?: string | null;
    }> & {
        content?: string | null;
        timestamp?: string | null;
    }>;
    userId?: string | null;
    username?: string | null;
    password?: string | null;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    contentElaborate: mongoose.Types.DocumentArray<{
        content?: string | null;
        timestamp?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        content?: string | null;
        timestamp?: string | null;
    }> & {
        content?: string | null;
        timestamp?: string | null;
    }>;
    userId?: string | null;
    username?: string | null;
    password?: string | null;
}>, {}, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & mongoose.FlatRecord<{
    contentElaborate: mongoose.Types.DocumentArray<{
        content?: string | null;
        timestamp?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.BSON.ObjectId, any, {
        content?: string | null;
        timestamp?: string | null;
    }> & {
        content?: string | null;
        timestamp?: string | null;
    }>;
    userId?: string | null;
    username?: string | null;
    password?: string | null;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>>;
export { Message, User };
//# sourceMappingURL=database.d.ts.map