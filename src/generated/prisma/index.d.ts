
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model apply
 * This model contains row level security and requires additional setup for migrations. Visit https://pris.ly/d/row-level-security for more info.
 */
export type apply = $Result.DefaultSelection<Prisma.$applyPayload>
/**
 * Model banishment
 * This table contains check constraints and requires additional setup for migrations. Visit https://pris.ly/d/check-constraints for more info.
 * This model contains row level security and requires additional setup for migrations. Visit https://pris.ly/d/row-level-security for more info.
 */
export type banishment = $Result.DefaultSelection<Prisma.$banishmentPayload>
/**
 * Model company
 * This model contains row level security and requires additional setup for migrations. Visit https://pris.ly/d/row-level-security for more info.
 */
export type company = $Result.DefaultSelection<Prisma.$companyPayload>
/**
 * Model job_offer
 * This model contains row level security and requires additional setup for migrations. Visit https://pris.ly/d/row-level-security for more info.
 */
export type job_offer = $Result.DefaultSelection<Prisma.$job_offerPayload>
/**
 * Model role_user
 * This model contains row level security and requires additional setup for migrations. Visit https://pris.ly/d/row-level-security for more info.
 */
export type role_user = $Result.DefaultSelection<Prisma.$role_userPayload>
/**
 * Model user_
 * This model contains row level security and requires additional setup for migrations. Visit https://pris.ly/d/row-level-security for more info.
 */
export type user_ = $Result.DefaultSelection<Prisma.$user_Payload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Applies
 * const applies = await prisma.apply.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Applies
   * const applies = await prisma.apply.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.apply`: Exposes CRUD operations for the **apply** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Applies
    * const applies = await prisma.apply.findMany()
    * ```
    */
  get apply(): Prisma.applyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.banishment`: Exposes CRUD operations for the **banishment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Banishments
    * const banishments = await prisma.banishment.findMany()
    * ```
    */
  get banishment(): Prisma.banishmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.company`: Exposes CRUD operations for the **company** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Companies
    * const companies = await prisma.company.findMany()
    * ```
    */
  get company(): Prisma.companyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.job_offer`: Exposes CRUD operations for the **job_offer** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Job_offers
    * const job_offers = await prisma.job_offer.findMany()
    * ```
    */
  get job_offer(): Prisma.job_offerDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.role_user`: Exposes CRUD operations for the **role_user** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Role_users
    * const role_users = await prisma.role_user.findMany()
    * ```
    */
  get role_user(): Prisma.role_userDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user_`: Exposes CRUD operations for the **user_** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more User_s
    * const user_s = await prisma.user_.findMany()
    * ```
    */
  get user_(): Prisma.user_Delegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.16.3
   * Query Engine version: bb420e667c1820a8c05a38023385f6cc7ef8e83a
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    apply: 'apply',
    banishment: 'banishment',
    company: 'company',
    job_offer: 'job_offer',
    role_user: 'role_user',
    user_: 'user_'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "apply" | "banishment" | "company" | "job_offer" | "role_user" | "user_"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      apply: {
        payload: Prisma.$applyPayload<ExtArgs>
        fields: Prisma.applyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.applyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$applyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.applyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$applyPayload>
          }
          findFirst: {
            args: Prisma.applyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$applyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.applyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$applyPayload>
          }
          findMany: {
            args: Prisma.applyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$applyPayload>[]
          }
          create: {
            args: Prisma.applyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$applyPayload>
          }
          createMany: {
            args: Prisma.applyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.applyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$applyPayload>[]
          }
          delete: {
            args: Prisma.applyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$applyPayload>
          }
          update: {
            args: Prisma.applyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$applyPayload>
          }
          deleteMany: {
            args: Prisma.applyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.applyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.applyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$applyPayload>[]
          }
          upsert: {
            args: Prisma.applyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$applyPayload>
          }
          aggregate: {
            args: Prisma.ApplyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateApply>
          }
          groupBy: {
            args: Prisma.applyGroupByArgs<ExtArgs>
            result: $Utils.Optional<ApplyGroupByOutputType>[]
          }
          count: {
            args: Prisma.applyCountArgs<ExtArgs>
            result: $Utils.Optional<ApplyCountAggregateOutputType> | number
          }
        }
      }
      banishment: {
        payload: Prisma.$banishmentPayload<ExtArgs>
        fields: Prisma.banishmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.banishmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$banishmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.banishmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$banishmentPayload>
          }
          findFirst: {
            args: Prisma.banishmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$banishmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.banishmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$banishmentPayload>
          }
          findMany: {
            args: Prisma.banishmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$banishmentPayload>[]
          }
          create: {
            args: Prisma.banishmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$banishmentPayload>
          }
          createMany: {
            args: Prisma.banishmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.banishmentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$banishmentPayload>[]
          }
          delete: {
            args: Prisma.banishmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$banishmentPayload>
          }
          update: {
            args: Prisma.banishmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$banishmentPayload>
          }
          deleteMany: {
            args: Prisma.banishmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.banishmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.banishmentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$banishmentPayload>[]
          }
          upsert: {
            args: Prisma.banishmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$banishmentPayload>
          }
          aggregate: {
            args: Prisma.BanishmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBanishment>
          }
          groupBy: {
            args: Prisma.banishmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<BanishmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.banishmentCountArgs<ExtArgs>
            result: $Utils.Optional<BanishmentCountAggregateOutputType> | number
          }
        }
      }
      company: {
        payload: Prisma.$companyPayload<ExtArgs>
        fields: Prisma.companyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.companyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$companyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.companyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$companyPayload>
          }
          findFirst: {
            args: Prisma.companyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$companyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.companyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$companyPayload>
          }
          findMany: {
            args: Prisma.companyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$companyPayload>[]
          }
          create: {
            args: Prisma.companyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$companyPayload>
          }
          createMany: {
            args: Prisma.companyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.companyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$companyPayload>[]
          }
          delete: {
            args: Prisma.companyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$companyPayload>
          }
          update: {
            args: Prisma.companyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$companyPayload>
          }
          deleteMany: {
            args: Prisma.companyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.companyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.companyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$companyPayload>[]
          }
          upsert: {
            args: Prisma.companyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$companyPayload>
          }
          aggregate: {
            args: Prisma.CompanyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCompany>
          }
          groupBy: {
            args: Prisma.companyGroupByArgs<ExtArgs>
            result: $Utils.Optional<CompanyGroupByOutputType>[]
          }
          count: {
            args: Prisma.companyCountArgs<ExtArgs>
            result: $Utils.Optional<CompanyCountAggregateOutputType> | number
          }
        }
      }
      job_offer: {
        payload: Prisma.$job_offerPayload<ExtArgs>
        fields: Prisma.job_offerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.job_offerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$job_offerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.job_offerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$job_offerPayload>
          }
          findFirst: {
            args: Prisma.job_offerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$job_offerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.job_offerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$job_offerPayload>
          }
          findMany: {
            args: Prisma.job_offerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$job_offerPayload>[]
          }
          create: {
            args: Prisma.job_offerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$job_offerPayload>
          }
          createMany: {
            args: Prisma.job_offerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.job_offerCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$job_offerPayload>[]
          }
          delete: {
            args: Prisma.job_offerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$job_offerPayload>
          }
          update: {
            args: Prisma.job_offerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$job_offerPayload>
          }
          deleteMany: {
            args: Prisma.job_offerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.job_offerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.job_offerUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$job_offerPayload>[]
          }
          upsert: {
            args: Prisma.job_offerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$job_offerPayload>
          }
          aggregate: {
            args: Prisma.Job_offerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateJob_offer>
          }
          groupBy: {
            args: Prisma.job_offerGroupByArgs<ExtArgs>
            result: $Utils.Optional<Job_offerGroupByOutputType>[]
          }
          count: {
            args: Prisma.job_offerCountArgs<ExtArgs>
            result: $Utils.Optional<Job_offerCountAggregateOutputType> | number
          }
        }
      }
      role_user: {
        payload: Prisma.$role_userPayload<ExtArgs>
        fields: Prisma.role_userFieldRefs
        operations: {
          findUnique: {
            args: Prisma.role_userFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$role_userPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.role_userFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$role_userPayload>
          }
          findFirst: {
            args: Prisma.role_userFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$role_userPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.role_userFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$role_userPayload>
          }
          findMany: {
            args: Prisma.role_userFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$role_userPayload>[]
          }
          create: {
            args: Prisma.role_userCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$role_userPayload>
          }
          createMany: {
            args: Prisma.role_userCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.role_userCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$role_userPayload>[]
          }
          delete: {
            args: Prisma.role_userDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$role_userPayload>
          }
          update: {
            args: Prisma.role_userUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$role_userPayload>
          }
          deleteMany: {
            args: Prisma.role_userDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.role_userUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.role_userUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$role_userPayload>[]
          }
          upsert: {
            args: Prisma.role_userUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$role_userPayload>
          }
          aggregate: {
            args: Prisma.Role_userAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRole_user>
          }
          groupBy: {
            args: Prisma.role_userGroupByArgs<ExtArgs>
            result: $Utils.Optional<Role_userGroupByOutputType>[]
          }
          count: {
            args: Prisma.role_userCountArgs<ExtArgs>
            result: $Utils.Optional<Role_userCountAggregateOutputType> | number
          }
        }
      }
      user_: {
        payload: Prisma.$user_Payload<ExtArgs>
        fields: Prisma.user_FieldRefs
        operations: {
          findUnique: {
            args: Prisma.user_FindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_Payload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.user_FindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_Payload>
          }
          findFirst: {
            args: Prisma.user_FindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_Payload> | null
          }
          findFirstOrThrow: {
            args: Prisma.user_FindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_Payload>
          }
          findMany: {
            args: Prisma.user_FindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_Payload>[]
          }
          create: {
            args: Prisma.user_CreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_Payload>
          }
          createMany: {
            args: Prisma.user_CreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.user_CreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_Payload>[]
          }
          delete: {
            args: Prisma.user_DeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_Payload>
          }
          update: {
            args: Prisma.user_UpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_Payload>
          }
          deleteMany: {
            args: Prisma.user_DeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.user_UpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.user_UpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_Payload>[]
          }
          upsert: {
            args: Prisma.user_UpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$user_Payload>
          }
          aggregate: {
            args: Prisma.User_AggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser_>
          }
          groupBy: {
            args: Prisma.user_GroupByArgs<ExtArgs>
            result: $Utils.Optional<User_GroupByOutputType>[]
          }
          count: {
            args: Prisma.user_CountArgs<ExtArgs>
            result: $Utils.Optional<User_CountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    apply?: applyOmit
    banishment?: banishmentOmit
    company?: companyOmit
    job_offer?: job_offerOmit
    role_user?: role_userOmit
    user_?: user_Omit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type CompanyCountOutputType
   */

  export type CompanyCountOutputType = {
    banishment: number
    job_offer: number
  }

  export type CompanyCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    banishment?: boolean | CompanyCountOutputTypeCountBanishmentArgs
    job_offer?: boolean | CompanyCountOutputTypeCountJob_offerArgs
  }

  // Custom InputTypes
  /**
   * CompanyCountOutputType without action
   */
  export type CompanyCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyCountOutputType
     */
    select?: CompanyCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CompanyCountOutputType without action
   */
  export type CompanyCountOutputTypeCountBanishmentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: banishmentWhereInput
  }

  /**
   * CompanyCountOutputType without action
   */
  export type CompanyCountOutputTypeCountJob_offerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: job_offerWhereInput
  }


  /**
   * Count Type Job_offerCountOutputType
   */

  export type Job_offerCountOutputType = {
    apply: number
  }

  export type Job_offerCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    apply?: boolean | Job_offerCountOutputTypeCountApplyArgs
  }

  // Custom InputTypes
  /**
   * Job_offerCountOutputType without action
   */
  export type Job_offerCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Job_offerCountOutputType
     */
    select?: Job_offerCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Job_offerCountOutputType without action
   */
  export type Job_offerCountOutputTypeCountApplyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: applyWhereInput
  }


  /**
   * Count Type Role_userCountOutputType
   */

  export type Role_userCountOutputType = {
    user_: number
  }

  export type Role_userCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user_?: boolean | Role_userCountOutputTypeCountUser_Args
  }

  // Custom InputTypes
  /**
   * Role_userCountOutputType without action
   */
  export type Role_userCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role_userCountOutputType
     */
    select?: Role_userCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Role_userCountOutputType without action
   */
  export type Role_userCountOutputTypeCountUser_Args<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: user_WhereInput
  }


  /**
   * Count Type User_CountOutputType
   */

  export type User_CountOutputType = {
    apply: number
    banishment_banishment_fk_adminTouser_: number
    banishment_banishment_fk_banished_userTouser_: number
  }

  export type User_CountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    apply?: boolean | User_CountOutputTypeCountApplyArgs
    banishment_banishment_fk_adminTouser_?: boolean | User_CountOutputTypeCountBanishment_banishment_fk_adminTouser_Args
    banishment_banishment_fk_banished_userTouser_?: boolean | User_CountOutputTypeCountBanishment_banishment_fk_banished_userTouser_Args
  }

  // Custom InputTypes
  /**
   * User_CountOutputType without action
   */
  export type User_CountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User_CountOutputType
     */
    select?: User_CountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * User_CountOutputType without action
   */
  export type User_CountOutputTypeCountApplyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: applyWhereInput
  }

  /**
   * User_CountOutputType without action
   */
  export type User_CountOutputTypeCountBanishment_banishment_fk_adminTouser_Args<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: banishmentWhereInput
  }

  /**
   * User_CountOutputType without action
   */
  export type User_CountOutputTypeCountBanishment_banishment_fk_banished_userTouser_Args<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: banishmentWhereInput
  }


  /**
   * Models
   */

  /**
   * Model apply
   */

  export type AggregateApply = {
    _count: ApplyCountAggregateOutputType | null
    _avg: ApplyAvgAggregateOutputType | null
    _sum: ApplySumAggregateOutputType | null
    _min: ApplyMinAggregateOutputType | null
    _max: ApplyMaxAggregateOutputType | null
  }

  export type ApplyAvgAggregateOutputType = {
    id_user: number | null
    id_job_offer: number | null
  }

  export type ApplySumAggregateOutputType = {
    id_user: number | null
    id_job_offer: number | null
  }

  export type ApplyMinAggregateOutputType = {
    id_user: number | null
    id_job_offer: number | null
    application_date: Date | null
    status: string | null
  }

  export type ApplyMaxAggregateOutputType = {
    id_user: number | null
    id_job_offer: number | null
    application_date: Date | null
    status: string | null
  }

  export type ApplyCountAggregateOutputType = {
    id_user: number
    id_job_offer: number
    application_date: number
    status: number
    _all: number
  }


  export type ApplyAvgAggregateInputType = {
    id_user?: true
    id_job_offer?: true
  }

  export type ApplySumAggregateInputType = {
    id_user?: true
    id_job_offer?: true
  }

  export type ApplyMinAggregateInputType = {
    id_user?: true
    id_job_offer?: true
    application_date?: true
    status?: true
  }

  export type ApplyMaxAggregateInputType = {
    id_user?: true
    id_job_offer?: true
    application_date?: true
    status?: true
  }

  export type ApplyCountAggregateInputType = {
    id_user?: true
    id_job_offer?: true
    application_date?: true
    status?: true
    _all?: true
  }

  export type ApplyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which apply to aggregate.
     */
    where?: applyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of applies to fetch.
     */
    orderBy?: applyOrderByWithRelationInput | applyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: applyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` applies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` applies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned applies
    **/
    _count?: true | ApplyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ApplyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ApplySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ApplyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ApplyMaxAggregateInputType
  }

  export type GetApplyAggregateType<T extends ApplyAggregateArgs> = {
        [P in keyof T & keyof AggregateApply]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateApply[P]>
      : GetScalarType<T[P], AggregateApply[P]>
  }




  export type applyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: applyWhereInput
    orderBy?: applyOrderByWithAggregationInput | applyOrderByWithAggregationInput[]
    by: ApplyScalarFieldEnum[] | ApplyScalarFieldEnum
    having?: applyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ApplyCountAggregateInputType | true
    _avg?: ApplyAvgAggregateInputType
    _sum?: ApplySumAggregateInputType
    _min?: ApplyMinAggregateInputType
    _max?: ApplyMaxAggregateInputType
  }

  export type ApplyGroupByOutputType = {
    id_user: number
    id_job_offer: number
    application_date: Date
    status: string
    _count: ApplyCountAggregateOutputType | null
    _avg: ApplyAvgAggregateOutputType | null
    _sum: ApplySumAggregateOutputType | null
    _min: ApplyMinAggregateOutputType | null
    _max: ApplyMaxAggregateOutputType | null
  }

  type GetApplyGroupByPayload<T extends applyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ApplyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ApplyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ApplyGroupByOutputType[P]>
            : GetScalarType<T[P], ApplyGroupByOutputType[P]>
        }
      >
    >


  export type applySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_user?: boolean
    id_job_offer?: boolean
    application_date?: boolean
    status?: boolean
    job_offer?: boolean | job_offerDefaultArgs<ExtArgs>
    user_?: boolean | user_DefaultArgs<ExtArgs>
  }, ExtArgs["result"]["apply"]>

  export type applySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_user?: boolean
    id_job_offer?: boolean
    application_date?: boolean
    status?: boolean
    job_offer?: boolean | job_offerDefaultArgs<ExtArgs>
    user_?: boolean | user_DefaultArgs<ExtArgs>
  }, ExtArgs["result"]["apply"]>

  export type applySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_user?: boolean
    id_job_offer?: boolean
    application_date?: boolean
    status?: boolean
    job_offer?: boolean | job_offerDefaultArgs<ExtArgs>
    user_?: boolean | user_DefaultArgs<ExtArgs>
  }, ExtArgs["result"]["apply"]>

  export type applySelectScalar = {
    id_user?: boolean
    id_job_offer?: boolean
    application_date?: boolean
    status?: boolean
  }

  export type applyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_user" | "id_job_offer" | "application_date" | "status", ExtArgs["result"]["apply"]>
  export type applyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    job_offer?: boolean | job_offerDefaultArgs<ExtArgs>
    user_?: boolean | user_DefaultArgs<ExtArgs>
  }
  export type applyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    job_offer?: boolean | job_offerDefaultArgs<ExtArgs>
    user_?: boolean | user_DefaultArgs<ExtArgs>
  }
  export type applyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    job_offer?: boolean | job_offerDefaultArgs<ExtArgs>
    user_?: boolean | user_DefaultArgs<ExtArgs>
  }

  export type $applyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "apply"
    objects: {
      job_offer: Prisma.$job_offerPayload<ExtArgs>
      user_: Prisma.$user_Payload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id_user: number
      id_job_offer: number
      application_date: Date
      status: string
    }, ExtArgs["result"]["apply"]>
    composites: {}
  }

  type applyGetPayload<S extends boolean | null | undefined | applyDefaultArgs> = $Result.GetResult<Prisma.$applyPayload, S>

  type applyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<applyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ApplyCountAggregateInputType | true
    }

  export interface applyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['apply'], meta: { name: 'apply' } }
    /**
     * Find zero or one Apply that matches the filter.
     * @param {applyFindUniqueArgs} args - Arguments to find a Apply
     * @example
     * // Get one Apply
     * const apply = await prisma.apply.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends applyFindUniqueArgs>(args: SelectSubset<T, applyFindUniqueArgs<ExtArgs>>): Prisma__applyClient<$Result.GetResult<Prisma.$applyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Apply that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {applyFindUniqueOrThrowArgs} args - Arguments to find a Apply
     * @example
     * // Get one Apply
     * const apply = await prisma.apply.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends applyFindUniqueOrThrowArgs>(args: SelectSubset<T, applyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__applyClient<$Result.GetResult<Prisma.$applyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Apply that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {applyFindFirstArgs} args - Arguments to find a Apply
     * @example
     * // Get one Apply
     * const apply = await prisma.apply.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends applyFindFirstArgs>(args?: SelectSubset<T, applyFindFirstArgs<ExtArgs>>): Prisma__applyClient<$Result.GetResult<Prisma.$applyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Apply that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {applyFindFirstOrThrowArgs} args - Arguments to find a Apply
     * @example
     * // Get one Apply
     * const apply = await prisma.apply.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends applyFindFirstOrThrowArgs>(args?: SelectSubset<T, applyFindFirstOrThrowArgs<ExtArgs>>): Prisma__applyClient<$Result.GetResult<Prisma.$applyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Applies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {applyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Applies
     * const applies = await prisma.apply.findMany()
     * 
     * // Get first 10 Applies
     * const applies = await prisma.apply.findMany({ take: 10 })
     * 
     * // Only select the `id_user`
     * const applyWithId_userOnly = await prisma.apply.findMany({ select: { id_user: true } })
     * 
     */
    findMany<T extends applyFindManyArgs>(args?: SelectSubset<T, applyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$applyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Apply.
     * @param {applyCreateArgs} args - Arguments to create a Apply.
     * @example
     * // Create one Apply
     * const Apply = await prisma.apply.create({
     *   data: {
     *     // ... data to create a Apply
     *   }
     * })
     * 
     */
    create<T extends applyCreateArgs>(args: SelectSubset<T, applyCreateArgs<ExtArgs>>): Prisma__applyClient<$Result.GetResult<Prisma.$applyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Applies.
     * @param {applyCreateManyArgs} args - Arguments to create many Applies.
     * @example
     * // Create many Applies
     * const apply = await prisma.apply.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends applyCreateManyArgs>(args?: SelectSubset<T, applyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Applies and returns the data saved in the database.
     * @param {applyCreateManyAndReturnArgs} args - Arguments to create many Applies.
     * @example
     * // Create many Applies
     * const apply = await prisma.apply.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Applies and only return the `id_user`
     * const applyWithId_userOnly = await prisma.apply.createManyAndReturn({
     *   select: { id_user: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends applyCreateManyAndReturnArgs>(args?: SelectSubset<T, applyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$applyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Apply.
     * @param {applyDeleteArgs} args - Arguments to delete one Apply.
     * @example
     * // Delete one Apply
     * const Apply = await prisma.apply.delete({
     *   where: {
     *     // ... filter to delete one Apply
     *   }
     * })
     * 
     */
    delete<T extends applyDeleteArgs>(args: SelectSubset<T, applyDeleteArgs<ExtArgs>>): Prisma__applyClient<$Result.GetResult<Prisma.$applyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Apply.
     * @param {applyUpdateArgs} args - Arguments to update one Apply.
     * @example
     * // Update one Apply
     * const apply = await prisma.apply.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends applyUpdateArgs>(args: SelectSubset<T, applyUpdateArgs<ExtArgs>>): Prisma__applyClient<$Result.GetResult<Prisma.$applyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Applies.
     * @param {applyDeleteManyArgs} args - Arguments to filter Applies to delete.
     * @example
     * // Delete a few Applies
     * const { count } = await prisma.apply.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends applyDeleteManyArgs>(args?: SelectSubset<T, applyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Applies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {applyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Applies
     * const apply = await prisma.apply.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends applyUpdateManyArgs>(args: SelectSubset<T, applyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Applies and returns the data updated in the database.
     * @param {applyUpdateManyAndReturnArgs} args - Arguments to update many Applies.
     * @example
     * // Update many Applies
     * const apply = await prisma.apply.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Applies and only return the `id_user`
     * const applyWithId_userOnly = await prisma.apply.updateManyAndReturn({
     *   select: { id_user: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends applyUpdateManyAndReturnArgs>(args: SelectSubset<T, applyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$applyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Apply.
     * @param {applyUpsertArgs} args - Arguments to update or create a Apply.
     * @example
     * // Update or create a Apply
     * const apply = await prisma.apply.upsert({
     *   create: {
     *     // ... data to create a Apply
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Apply we want to update
     *   }
     * })
     */
    upsert<T extends applyUpsertArgs>(args: SelectSubset<T, applyUpsertArgs<ExtArgs>>): Prisma__applyClient<$Result.GetResult<Prisma.$applyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Applies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {applyCountArgs} args - Arguments to filter Applies to count.
     * @example
     * // Count the number of Applies
     * const count = await prisma.apply.count({
     *   where: {
     *     // ... the filter for the Applies we want to count
     *   }
     * })
    **/
    count<T extends applyCountArgs>(
      args?: Subset<T, applyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ApplyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Apply.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApplyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ApplyAggregateArgs>(args: Subset<T, ApplyAggregateArgs>): Prisma.PrismaPromise<GetApplyAggregateType<T>>

    /**
     * Group by Apply.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {applyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends applyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: applyGroupByArgs['orderBy'] }
        : { orderBy?: applyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, applyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetApplyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the apply model
   */
  readonly fields: applyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for apply.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__applyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    job_offer<T extends job_offerDefaultArgs<ExtArgs> = {}>(args?: Subset<T, job_offerDefaultArgs<ExtArgs>>): Prisma__job_offerClient<$Result.GetResult<Prisma.$job_offerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    user_<T extends user_DefaultArgs<ExtArgs> = {}>(args?: Subset<T, user_DefaultArgs<ExtArgs>>): Prisma__user_Client<$Result.GetResult<Prisma.$user_Payload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the apply model
   */
  interface applyFieldRefs {
    readonly id_user: FieldRef<"apply", 'Int'>
    readonly id_job_offer: FieldRef<"apply", 'Int'>
    readonly application_date: FieldRef<"apply", 'DateTime'>
    readonly status: FieldRef<"apply", 'String'>
  }
    

  // Custom InputTypes
  /**
   * apply findUnique
   */
  export type applyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the apply
     */
    select?: applySelect<ExtArgs> | null
    /**
     * Omit specific fields from the apply
     */
    omit?: applyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: applyInclude<ExtArgs> | null
    /**
     * Filter, which apply to fetch.
     */
    where: applyWhereUniqueInput
  }

  /**
   * apply findUniqueOrThrow
   */
  export type applyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the apply
     */
    select?: applySelect<ExtArgs> | null
    /**
     * Omit specific fields from the apply
     */
    omit?: applyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: applyInclude<ExtArgs> | null
    /**
     * Filter, which apply to fetch.
     */
    where: applyWhereUniqueInput
  }

  /**
   * apply findFirst
   */
  export type applyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the apply
     */
    select?: applySelect<ExtArgs> | null
    /**
     * Omit specific fields from the apply
     */
    omit?: applyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: applyInclude<ExtArgs> | null
    /**
     * Filter, which apply to fetch.
     */
    where?: applyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of applies to fetch.
     */
    orderBy?: applyOrderByWithRelationInput | applyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for applies.
     */
    cursor?: applyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` applies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` applies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of applies.
     */
    distinct?: ApplyScalarFieldEnum | ApplyScalarFieldEnum[]
  }

  /**
   * apply findFirstOrThrow
   */
  export type applyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the apply
     */
    select?: applySelect<ExtArgs> | null
    /**
     * Omit specific fields from the apply
     */
    omit?: applyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: applyInclude<ExtArgs> | null
    /**
     * Filter, which apply to fetch.
     */
    where?: applyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of applies to fetch.
     */
    orderBy?: applyOrderByWithRelationInput | applyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for applies.
     */
    cursor?: applyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` applies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` applies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of applies.
     */
    distinct?: ApplyScalarFieldEnum | ApplyScalarFieldEnum[]
  }

  /**
   * apply findMany
   */
  export type applyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the apply
     */
    select?: applySelect<ExtArgs> | null
    /**
     * Omit specific fields from the apply
     */
    omit?: applyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: applyInclude<ExtArgs> | null
    /**
     * Filter, which applies to fetch.
     */
    where?: applyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of applies to fetch.
     */
    orderBy?: applyOrderByWithRelationInput | applyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing applies.
     */
    cursor?: applyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` applies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` applies.
     */
    skip?: number
    distinct?: ApplyScalarFieldEnum | ApplyScalarFieldEnum[]
  }

  /**
   * apply create
   */
  export type applyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the apply
     */
    select?: applySelect<ExtArgs> | null
    /**
     * Omit specific fields from the apply
     */
    omit?: applyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: applyInclude<ExtArgs> | null
    /**
     * The data needed to create a apply.
     */
    data: XOR<applyCreateInput, applyUncheckedCreateInput>
  }

  /**
   * apply createMany
   */
  export type applyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many applies.
     */
    data: applyCreateManyInput | applyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * apply createManyAndReturn
   */
  export type applyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the apply
     */
    select?: applySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the apply
     */
    omit?: applyOmit<ExtArgs> | null
    /**
     * The data used to create many applies.
     */
    data: applyCreateManyInput | applyCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: applyIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * apply update
   */
  export type applyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the apply
     */
    select?: applySelect<ExtArgs> | null
    /**
     * Omit specific fields from the apply
     */
    omit?: applyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: applyInclude<ExtArgs> | null
    /**
     * The data needed to update a apply.
     */
    data: XOR<applyUpdateInput, applyUncheckedUpdateInput>
    /**
     * Choose, which apply to update.
     */
    where: applyWhereUniqueInput
  }

  /**
   * apply updateMany
   */
  export type applyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update applies.
     */
    data: XOR<applyUpdateManyMutationInput, applyUncheckedUpdateManyInput>
    /**
     * Filter which applies to update
     */
    where?: applyWhereInput
    /**
     * Limit how many applies to update.
     */
    limit?: number
  }

  /**
   * apply updateManyAndReturn
   */
  export type applyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the apply
     */
    select?: applySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the apply
     */
    omit?: applyOmit<ExtArgs> | null
    /**
     * The data used to update applies.
     */
    data: XOR<applyUpdateManyMutationInput, applyUncheckedUpdateManyInput>
    /**
     * Filter which applies to update
     */
    where?: applyWhereInput
    /**
     * Limit how many applies to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: applyIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * apply upsert
   */
  export type applyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the apply
     */
    select?: applySelect<ExtArgs> | null
    /**
     * Omit specific fields from the apply
     */
    omit?: applyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: applyInclude<ExtArgs> | null
    /**
     * The filter to search for the apply to update in case it exists.
     */
    where: applyWhereUniqueInput
    /**
     * In case the apply found by the `where` argument doesn't exist, create a new apply with this data.
     */
    create: XOR<applyCreateInput, applyUncheckedCreateInput>
    /**
     * In case the apply was found with the provided `where` argument, update it with this data.
     */
    update: XOR<applyUpdateInput, applyUncheckedUpdateInput>
  }

  /**
   * apply delete
   */
  export type applyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the apply
     */
    select?: applySelect<ExtArgs> | null
    /**
     * Omit specific fields from the apply
     */
    omit?: applyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: applyInclude<ExtArgs> | null
    /**
     * Filter which apply to delete.
     */
    where: applyWhereUniqueInput
  }

  /**
   * apply deleteMany
   */
  export type applyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which applies to delete
     */
    where?: applyWhereInput
    /**
     * Limit how many applies to delete.
     */
    limit?: number
  }

  /**
   * apply without action
   */
  export type applyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the apply
     */
    select?: applySelect<ExtArgs> | null
    /**
     * Omit specific fields from the apply
     */
    omit?: applyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: applyInclude<ExtArgs> | null
  }


  /**
   * Model banishment
   */

  export type AggregateBanishment = {
    _count: BanishmentCountAggregateOutputType | null
    _avg: BanishmentAvgAggregateOutputType | null
    _sum: BanishmentSumAggregateOutputType | null
    _min: BanishmentMinAggregateOutputType | null
    _max: BanishmentMaxAggregateOutputType | null
  }

  export type BanishmentAvgAggregateOutputType = {
    id_banishment: number | null
    fk_banished_user: number | null
    fk_banished_company: number | null
    fk_admin: number | null
  }

  export type BanishmentSumAggregateOutputType = {
    id_banishment: number | null
    fk_banished_user: number | null
    fk_banished_company: number | null
    fk_admin: number | null
  }

  export type BanishmentMinAggregateOutputType = {
    id_banishment: number | null
    start_date: Date | null
    end_date: Date | null
    fk_banished_user: number | null
    fk_banished_company: number | null
    fk_admin: number | null
  }

  export type BanishmentMaxAggregateOutputType = {
    id_banishment: number | null
    start_date: Date | null
    end_date: Date | null
    fk_banished_user: number | null
    fk_banished_company: number | null
    fk_admin: number | null
  }

  export type BanishmentCountAggregateOutputType = {
    id_banishment: number
    start_date: number
    end_date: number
    fk_banished_user: number
    fk_banished_company: number
    fk_admin: number
    _all: number
  }


  export type BanishmentAvgAggregateInputType = {
    id_banishment?: true
    fk_banished_user?: true
    fk_banished_company?: true
    fk_admin?: true
  }

  export type BanishmentSumAggregateInputType = {
    id_banishment?: true
    fk_banished_user?: true
    fk_banished_company?: true
    fk_admin?: true
  }

  export type BanishmentMinAggregateInputType = {
    id_banishment?: true
    start_date?: true
    end_date?: true
    fk_banished_user?: true
    fk_banished_company?: true
    fk_admin?: true
  }

  export type BanishmentMaxAggregateInputType = {
    id_banishment?: true
    start_date?: true
    end_date?: true
    fk_banished_user?: true
    fk_banished_company?: true
    fk_admin?: true
  }

  export type BanishmentCountAggregateInputType = {
    id_banishment?: true
    start_date?: true
    end_date?: true
    fk_banished_user?: true
    fk_banished_company?: true
    fk_admin?: true
    _all?: true
  }

  export type BanishmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which banishment to aggregate.
     */
    where?: banishmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of banishments to fetch.
     */
    orderBy?: banishmentOrderByWithRelationInput | banishmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: banishmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` banishments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` banishments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned banishments
    **/
    _count?: true | BanishmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BanishmentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BanishmentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BanishmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BanishmentMaxAggregateInputType
  }

  export type GetBanishmentAggregateType<T extends BanishmentAggregateArgs> = {
        [P in keyof T & keyof AggregateBanishment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBanishment[P]>
      : GetScalarType<T[P], AggregateBanishment[P]>
  }




  export type banishmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: banishmentWhereInput
    orderBy?: banishmentOrderByWithAggregationInput | banishmentOrderByWithAggregationInput[]
    by: BanishmentScalarFieldEnum[] | BanishmentScalarFieldEnum
    having?: banishmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BanishmentCountAggregateInputType | true
    _avg?: BanishmentAvgAggregateInputType
    _sum?: BanishmentSumAggregateInputType
    _min?: BanishmentMinAggregateInputType
    _max?: BanishmentMaxAggregateInputType
  }

  export type BanishmentGroupByOutputType = {
    id_banishment: number
    start_date: Date
    end_date: Date
    fk_banished_user: number | null
    fk_banished_company: number | null
    fk_admin: number
    _count: BanishmentCountAggregateOutputType | null
    _avg: BanishmentAvgAggregateOutputType | null
    _sum: BanishmentSumAggregateOutputType | null
    _min: BanishmentMinAggregateOutputType | null
    _max: BanishmentMaxAggregateOutputType | null
  }

  type GetBanishmentGroupByPayload<T extends banishmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BanishmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BanishmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BanishmentGroupByOutputType[P]>
            : GetScalarType<T[P], BanishmentGroupByOutputType[P]>
        }
      >
    >


  export type banishmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_banishment?: boolean
    start_date?: boolean
    end_date?: boolean
    fk_banished_user?: boolean
    fk_banished_company?: boolean
    fk_admin?: boolean
    user__banishment_fk_adminTouser_?: boolean | user_DefaultArgs<ExtArgs>
    company?: boolean | banishment$companyArgs<ExtArgs>
    user__banishment_fk_banished_userTouser_?: boolean | banishment$user__banishment_fk_banished_userTouser_Args<ExtArgs>
  }, ExtArgs["result"]["banishment"]>

  export type banishmentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_banishment?: boolean
    start_date?: boolean
    end_date?: boolean
    fk_banished_user?: boolean
    fk_banished_company?: boolean
    fk_admin?: boolean
    user__banishment_fk_adminTouser_?: boolean | user_DefaultArgs<ExtArgs>
    company?: boolean | banishment$companyArgs<ExtArgs>
    user__banishment_fk_banished_userTouser_?: boolean | banishment$user__banishment_fk_banished_userTouser_Args<ExtArgs>
  }, ExtArgs["result"]["banishment"]>

  export type banishmentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_banishment?: boolean
    start_date?: boolean
    end_date?: boolean
    fk_banished_user?: boolean
    fk_banished_company?: boolean
    fk_admin?: boolean
    user__banishment_fk_adminTouser_?: boolean | user_DefaultArgs<ExtArgs>
    company?: boolean | banishment$companyArgs<ExtArgs>
    user__banishment_fk_banished_userTouser_?: boolean | banishment$user__banishment_fk_banished_userTouser_Args<ExtArgs>
  }, ExtArgs["result"]["banishment"]>

  export type banishmentSelectScalar = {
    id_banishment?: boolean
    start_date?: boolean
    end_date?: boolean
    fk_banished_user?: boolean
    fk_banished_company?: boolean
    fk_admin?: boolean
  }

  export type banishmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_banishment" | "start_date" | "end_date" | "fk_banished_user" | "fk_banished_company" | "fk_admin", ExtArgs["result"]["banishment"]>
  export type banishmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user__banishment_fk_adminTouser_?: boolean | user_DefaultArgs<ExtArgs>
    company?: boolean | banishment$companyArgs<ExtArgs>
    user__banishment_fk_banished_userTouser_?: boolean | banishment$user__banishment_fk_banished_userTouser_Args<ExtArgs>
  }
  export type banishmentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user__banishment_fk_adminTouser_?: boolean | user_DefaultArgs<ExtArgs>
    company?: boolean | banishment$companyArgs<ExtArgs>
    user__banishment_fk_banished_userTouser_?: boolean | banishment$user__banishment_fk_banished_userTouser_Args<ExtArgs>
  }
  export type banishmentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user__banishment_fk_adminTouser_?: boolean | user_DefaultArgs<ExtArgs>
    company?: boolean | banishment$companyArgs<ExtArgs>
    user__banishment_fk_banished_userTouser_?: boolean | banishment$user__banishment_fk_banished_userTouser_Args<ExtArgs>
  }

  export type $banishmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "banishment"
    objects: {
      user__banishment_fk_adminTouser_: Prisma.$user_Payload<ExtArgs>
      company: Prisma.$companyPayload<ExtArgs> | null
      user__banishment_fk_banished_userTouser_: Prisma.$user_Payload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id_banishment: number
      start_date: Date
      end_date: Date
      fk_banished_user: number | null
      fk_banished_company: number | null
      fk_admin: number
    }, ExtArgs["result"]["banishment"]>
    composites: {}
  }

  type banishmentGetPayload<S extends boolean | null | undefined | banishmentDefaultArgs> = $Result.GetResult<Prisma.$banishmentPayload, S>

  type banishmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<banishmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BanishmentCountAggregateInputType | true
    }

  export interface banishmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['banishment'], meta: { name: 'banishment' } }
    /**
     * Find zero or one Banishment that matches the filter.
     * @param {banishmentFindUniqueArgs} args - Arguments to find a Banishment
     * @example
     * // Get one Banishment
     * const banishment = await prisma.banishment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends banishmentFindUniqueArgs>(args: SelectSubset<T, banishmentFindUniqueArgs<ExtArgs>>): Prisma__banishmentClient<$Result.GetResult<Prisma.$banishmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Banishment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {banishmentFindUniqueOrThrowArgs} args - Arguments to find a Banishment
     * @example
     * // Get one Banishment
     * const banishment = await prisma.banishment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends banishmentFindUniqueOrThrowArgs>(args: SelectSubset<T, banishmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__banishmentClient<$Result.GetResult<Prisma.$banishmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Banishment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {banishmentFindFirstArgs} args - Arguments to find a Banishment
     * @example
     * // Get one Banishment
     * const banishment = await prisma.banishment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends banishmentFindFirstArgs>(args?: SelectSubset<T, banishmentFindFirstArgs<ExtArgs>>): Prisma__banishmentClient<$Result.GetResult<Prisma.$banishmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Banishment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {banishmentFindFirstOrThrowArgs} args - Arguments to find a Banishment
     * @example
     * // Get one Banishment
     * const banishment = await prisma.banishment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends banishmentFindFirstOrThrowArgs>(args?: SelectSubset<T, banishmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__banishmentClient<$Result.GetResult<Prisma.$banishmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Banishments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {banishmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Banishments
     * const banishments = await prisma.banishment.findMany()
     * 
     * // Get first 10 Banishments
     * const banishments = await prisma.banishment.findMany({ take: 10 })
     * 
     * // Only select the `id_banishment`
     * const banishmentWithId_banishmentOnly = await prisma.banishment.findMany({ select: { id_banishment: true } })
     * 
     */
    findMany<T extends banishmentFindManyArgs>(args?: SelectSubset<T, banishmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$banishmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Banishment.
     * @param {banishmentCreateArgs} args - Arguments to create a Banishment.
     * @example
     * // Create one Banishment
     * const Banishment = await prisma.banishment.create({
     *   data: {
     *     // ... data to create a Banishment
     *   }
     * })
     * 
     */
    create<T extends banishmentCreateArgs>(args: SelectSubset<T, banishmentCreateArgs<ExtArgs>>): Prisma__banishmentClient<$Result.GetResult<Prisma.$banishmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Banishments.
     * @param {banishmentCreateManyArgs} args - Arguments to create many Banishments.
     * @example
     * // Create many Banishments
     * const banishment = await prisma.banishment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends banishmentCreateManyArgs>(args?: SelectSubset<T, banishmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Banishments and returns the data saved in the database.
     * @param {banishmentCreateManyAndReturnArgs} args - Arguments to create many Banishments.
     * @example
     * // Create many Banishments
     * const banishment = await prisma.banishment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Banishments and only return the `id_banishment`
     * const banishmentWithId_banishmentOnly = await prisma.banishment.createManyAndReturn({
     *   select: { id_banishment: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends banishmentCreateManyAndReturnArgs>(args?: SelectSubset<T, banishmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$banishmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Banishment.
     * @param {banishmentDeleteArgs} args - Arguments to delete one Banishment.
     * @example
     * // Delete one Banishment
     * const Banishment = await prisma.banishment.delete({
     *   where: {
     *     // ... filter to delete one Banishment
     *   }
     * })
     * 
     */
    delete<T extends banishmentDeleteArgs>(args: SelectSubset<T, banishmentDeleteArgs<ExtArgs>>): Prisma__banishmentClient<$Result.GetResult<Prisma.$banishmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Banishment.
     * @param {banishmentUpdateArgs} args - Arguments to update one Banishment.
     * @example
     * // Update one Banishment
     * const banishment = await prisma.banishment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends banishmentUpdateArgs>(args: SelectSubset<T, banishmentUpdateArgs<ExtArgs>>): Prisma__banishmentClient<$Result.GetResult<Prisma.$banishmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Banishments.
     * @param {banishmentDeleteManyArgs} args - Arguments to filter Banishments to delete.
     * @example
     * // Delete a few Banishments
     * const { count } = await prisma.banishment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends banishmentDeleteManyArgs>(args?: SelectSubset<T, banishmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Banishments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {banishmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Banishments
     * const banishment = await prisma.banishment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends banishmentUpdateManyArgs>(args: SelectSubset<T, banishmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Banishments and returns the data updated in the database.
     * @param {banishmentUpdateManyAndReturnArgs} args - Arguments to update many Banishments.
     * @example
     * // Update many Banishments
     * const banishment = await prisma.banishment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Banishments and only return the `id_banishment`
     * const banishmentWithId_banishmentOnly = await prisma.banishment.updateManyAndReturn({
     *   select: { id_banishment: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends banishmentUpdateManyAndReturnArgs>(args: SelectSubset<T, banishmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$banishmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Banishment.
     * @param {banishmentUpsertArgs} args - Arguments to update or create a Banishment.
     * @example
     * // Update or create a Banishment
     * const banishment = await prisma.banishment.upsert({
     *   create: {
     *     // ... data to create a Banishment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Banishment we want to update
     *   }
     * })
     */
    upsert<T extends banishmentUpsertArgs>(args: SelectSubset<T, banishmentUpsertArgs<ExtArgs>>): Prisma__banishmentClient<$Result.GetResult<Prisma.$banishmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Banishments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {banishmentCountArgs} args - Arguments to filter Banishments to count.
     * @example
     * // Count the number of Banishments
     * const count = await prisma.banishment.count({
     *   where: {
     *     // ... the filter for the Banishments we want to count
     *   }
     * })
    **/
    count<T extends banishmentCountArgs>(
      args?: Subset<T, banishmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BanishmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Banishment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BanishmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BanishmentAggregateArgs>(args: Subset<T, BanishmentAggregateArgs>): Prisma.PrismaPromise<GetBanishmentAggregateType<T>>

    /**
     * Group by Banishment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {banishmentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends banishmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: banishmentGroupByArgs['orderBy'] }
        : { orderBy?: banishmentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, banishmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBanishmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the banishment model
   */
  readonly fields: banishmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for banishment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__banishmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user__banishment_fk_adminTouser_<T extends user_DefaultArgs<ExtArgs> = {}>(args?: Subset<T, user_DefaultArgs<ExtArgs>>): Prisma__user_Client<$Result.GetResult<Prisma.$user_Payload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    company<T extends banishment$companyArgs<ExtArgs> = {}>(args?: Subset<T, banishment$companyArgs<ExtArgs>>): Prisma__companyClient<$Result.GetResult<Prisma.$companyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    user__banishment_fk_banished_userTouser_<T extends banishment$user__banishment_fk_banished_userTouser_Args<ExtArgs> = {}>(args?: Subset<T, banishment$user__banishment_fk_banished_userTouser_Args<ExtArgs>>): Prisma__user_Client<$Result.GetResult<Prisma.$user_Payload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the banishment model
   */
  interface banishmentFieldRefs {
    readonly id_banishment: FieldRef<"banishment", 'Int'>
    readonly start_date: FieldRef<"banishment", 'DateTime'>
    readonly end_date: FieldRef<"banishment", 'DateTime'>
    readonly fk_banished_user: FieldRef<"banishment", 'Int'>
    readonly fk_banished_company: FieldRef<"banishment", 'Int'>
    readonly fk_admin: FieldRef<"banishment", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * banishment findUnique
   */
  export type banishmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the banishment
     */
    select?: banishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the banishment
     */
    omit?: banishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: banishmentInclude<ExtArgs> | null
    /**
     * Filter, which banishment to fetch.
     */
    where: banishmentWhereUniqueInput
  }

  /**
   * banishment findUniqueOrThrow
   */
  export type banishmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the banishment
     */
    select?: banishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the banishment
     */
    omit?: banishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: banishmentInclude<ExtArgs> | null
    /**
     * Filter, which banishment to fetch.
     */
    where: banishmentWhereUniqueInput
  }

  /**
   * banishment findFirst
   */
  export type banishmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the banishment
     */
    select?: banishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the banishment
     */
    omit?: banishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: banishmentInclude<ExtArgs> | null
    /**
     * Filter, which banishment to fetch.
     */
    where?: banishmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of banishments to fetch.
     */
    orderBy?: banishmentOrderByWithRelationInput | banishmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for banishments.
     */
    cursor?: banishmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` banishments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` banishments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of banishments.
     */
    distinct?: BanishmentScalarFieldEnum | BanishmentScalarFieldEnum[]
  }

  /**
   * banishment findFirstOrThrow
   */
  export type banishmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the banishment
     */
    select?: banishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the banishment
     */
    omit?: banishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: banishmentInclude<ExtArgs> | null
    /**
     * Filter, which banishment to fetch.
     */
    where?: banishmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of banishments to fetch.
     */
    orderBy?: banishmentOrderByWithRelationInput | banishmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for banishments.
     */
    cursor?: banishmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` banishments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` banishments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of banishments.
     */
    distinct?: BanishmentScalarFieldEnum | BanishmentScalarFieldEnum[]
  }

  /**
   * banishment findMany
   */
  export type banishmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the banishment
     */
    select?: banishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the banishment
     */
    omit?: banishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: banishmentInclude<ExtArgs> | null
    /**
     * Filter, which banishments to fetch.
     */
    where?: banishmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of banishments to fetch.
     */
    orderBy?: banishmentOrderByWithRelationInput | banishmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing banishments.
     */
    cursor?: banishmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` banishments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` banishments.
     */
    skip?: number
    distinct?: BanishmentScalarFieldEnum | BanishmentScalarFieldEnum[]
  }

  /**
   * banishment create
   */
  export type banishmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the banishment
     */
    select?: banishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the banishment
     */
    omit?: banishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: banishmentInclude<ExtArgs> | null
    /**
     * The data needed to create a banishment.
     */
    data: XOR<banishmentCreateInput, banishmentUncheckedCreateInput>
  }

  /**
   * banishment createMany
   */
  export type banishmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many banishments.
     */
    data: banishmentCreateManyInput | banishmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * banishment createManyAndReturn
   */
  export type banishmentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the banishment
     */
    select?: banishmentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the banishment
     */
    omit?: banishmentOmit<ExtArgs> | null
    /**
     * The data used to create many banishments.
     */
    data: banishmentCreateManyInput | banishmentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: banishmentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * banishment update
   */
  export type banishmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the banishment
     */
    select?: banishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the banishment
     */
    omit?: banishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: banishmentInclude<ExtArgs> | null
    /**
     * The data needed to update a banishment.
     */
    data: XOR<banishmentUpdateInput, banishmentUncheckedUpdateInput>
    /**
     * Choose, which banishment to update.
     */
    where: banishmentWhereUniqueInput
  }

  /**
   * banishment updateMany
   */
  export type banishmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update banishments.
     */
    data: XOR<banishmentUpdateManyMutationInput, banishmentUncheckedUpdateManyInput>
    /**
     * Filter which banishments to update
     */
    where?: banishmentWhereInput
    /**
     * Limit how many banishments to update.
     */
    limit?: number
  }

  /**
   * banishment updateManyAndReturn
   */
  export type banishmentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the banishment
     */
    select?: banishmentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the banishment
     */
    omit?: banishmentOmit<ExtArgs> | null
    /**
     * The data used to update banishments.
     */
    data: XOR<banishmentUpdateManyMutationInput, banishmentUncheckedUpdateManyInput>
    /**
     * Filter which banishments to update
     */
    where?: banishmentWhereInput
    /**
     * Limit how many banishments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: banishmentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * banishment upsert
   */
  export type banishmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the banishment
     */
    select?: banishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the banishment
     */
    omit?: banishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: banishmentInclude<ExtArgs> | null
    /**
     * The filter to search for the banishment to update in case it exists.
     */
    where: banishmentWhereUniqueInput
    /**
     * In case the banishment found by the `where` argument doesn't exist, create a new banishment with this data.
     */
    create: XOR<banishmentCreateInput, banishmentUncheckedCreateInput>
    /**
     * In case the banishment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<banishmentUpdateInput, banishmentUncheckedUpdateInput>
  }

  /**
   * banishment delete
   */
  export type banishmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the banishment
     */
    select?: banishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the banishment
     */
    omit?: banishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: banishmentInclude<ExtArgs> | null
    /**
     * Filter which banishment to delete.
     */
    where: banishmentWhereUniqueInput
  }

  /**
   * banishment deleteMany
   */
  export type banishmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which banishments to delete
     */
    where?: banishmentWhereInput
    /**
     * Limit how many banishments to delete.
     */
    limit?: number
  }

  /**
   * banishment.company
   */
  export type banishment$companyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the company
     */
    select?: companySelect<ExtArgs> | null
    /**
     * Omit specific fields from the company
     */
    omit?: companyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: companyInclude<ExtArgs> | null
    where?: companyWhereInput
  }

  /**
   * banishment.user__banishment_fk_banished_userTouser_
   */
  export type banishment$user__banishment_fk_banished_userTouser_Args<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_
     */
    select?: user_Select<ExtArgs> | null
    /**
     * Omit specific fields from the user_
     */
    omit?: user_Omit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_Include<ExtArgs> | null
    where?: user_WhereInput
  }

  /**
   * banishment without action
   */
  export type banishmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the banishment
     */
    select?: banishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the banishment
     */
    omit?: banishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: banishmentInclude<ExtArgs> | null
  }


  /**
   * Model company
   */

  export type AggregateCompany = {
    _count: CompanyCountAggregateOutputType | null
    _avg: CompanyAvgAggregateOutputType | null
    _sum: CompanySumAggregateOutputType | null
    _min: CompanyMinAggregateOutputType | null
    _max: CompanyMaxAggregateOutputType | null
  }

  export type CompanyAvgAggregateOutputType = {
    id_company: number | null
  }

  export type CompanySumAggregateOutputType = {
    id_company: number | null
  }

  export type CompanyMinAggregateOutputType = {
    id_company: number | null
    name: string | null
    description: string | null
    website: string | null
    created_at: Date | null
  }

  export type CompanyMaxAggregateOutputType = {
    id_company: number | null
    name: string | null
    description: string | null
    website: string | null
    created_at: Date | null
  }

  export type CompanyCountAggregateOutputType = {
    id_company: number
    name: number
    description: number
    website: number
    created_at: number
    _all: number
  }


  export type CompanyAvgAggregateInputType = {
    id_company?: true
  }

  export type CompanySumAggregateInputType = {
    id_company?: true
  }

  export type CompanyMinAggregateInputType = {
    id_company?: true
    name?: true
    description?: true
    website?: true
    created_at?: true
  }

  export type CompanyMaxAggregateInputType = {
    id_company?: true
    name?: true
    description?: true
    website?: true
    created_at?: true
  }

  export type CompanyCountAggregateInputType = {
    id_company?: true
    name?: true
    description?: true
    website?: true
    created_at?: true
    _all?: true
  }

  export type CompanyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which company to aggregate.
     */
    where?: companyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of companies to fetch.
     */
    orderBy?: companyOrderByWithRelationInput | companyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: companyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned companies
    **/
    _count?: true | CompanyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CompanyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CompanySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CompanyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CompanyMaxAggregateInputType
  }

  export type GetCompanyAggregateType<T extends CompanyAggregateArgs> = {
        [P in keyof T & keyof AggregateCompany]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCompany[P]>
      : GetScalarType<T[P], AggregateCompany[P]>
  }




  export type companyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: companyWhereInput
    orderBy?: companyOrderByWithAggregationInput | companyOrderByWithAggregationInput[]
    by: CompanyScalarFieldEnum[] | CompanyScalarFieldEnum
    having?: companyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CompanyCountAggregateInputType | true
    _avg?: CompanyAvgAggregateInputType
    _sum?: CompanySumAggregateInputType
    _min?: CompanyMinAggregateInputType
    _max?: CompanyMaxAggregateInputType
  }

  export type CompanyGroupByOutputType = {
    id_company: number
    name: string
    description: string
    website: string | null
    created_at: Date
    _count: CompanyCountAggregateOutputType | null
    _avg: CompanyAvgAggregateOutputType | null
    _sum: CompanySumAggregateOutputType | null
    _min: CompanyMinAggregateOutputType | null
    _max: CompanyMaxAggregateOutputType | null
  }

  type GetCompanyGroupByPayload<T extends companyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CompanyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CompanyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CompanyGroupByOutputType[P]>
            : GetScalarType<T[P], CompanyGroupByOutputType[P]>
        }
      >
    >


  export type companySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_company?: boolean
    name?: boolean
    description?: boolean
    website?: boolean
    created_at?: boolean
    banishment?: boolean | company$banishmentArgs<ExtArgs>
    job_offer?: boolean | company$job_offerArgs<ExtArgs>
    _count?: boolean | CompanyCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["company"]>

  export type companySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_company?: boolean
    name?: boolean
    description?: boolean
    website?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["company"]>

  export type companySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_company?: boolean
    name?: boolean
    description?: boolean
    website?: boolean
    created_at?: boolean
  }, ExtArgs["result"]["company"]>

  export type companySelectScalar = {
    id_company?: boolean
    name?: boolean
    description?: boolean
    website?: boolean
    created_at?: boolean
  }

  export type companyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_company" | "name" | "description" | "website" | "created_at", ExtArgs["result"]["company"]>
  export type companyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    banishment?: boolean | company$banishmentArgs<ExtArgs>
    job_offer?: boolean | company$job_offerArgs<ExtArgs>
    _count?: boolean | CompanyCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type companyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type companyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $companyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "company"
    objects: {
      banishment: Prisma.$banishmentPayload<ExtArgs>[]
      job_offer: Prisma.$job_offerPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id_company: number
      name: string
      description: string
      website: string | null
      created_at: Date
    }, ExtArgs["result"]["company"]>
    composites: {}
  }

  type companyGetPayload<S extends boolean | null | undefined | companyDefaultArgs> = $Result.GetResult<Prisma.$companyPayload, S>

  type companyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<companyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CompanyCountAggregateInputType | true
    }

  export interface companyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['company'], meta: { name: 'company' } }
    /**
     * Find zero or one Company that matches the filter.
     * @param {companyFindUniqueArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends companyFindUniqueArgs>(args: SelectSubset<T, companyFindUniqueArgs<ExtArgs>>): Prisma__companyClient<$Result.GetResult<Prisma.$companyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Company that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {companyFindUniqueOrThrowArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends companyFindUniqueOrThrowArgs>(args: SelectSubset<T, companyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__companyClient<$Result.GetResult<Prisma.$companyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Company that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {companyFindFirstArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends companyFindFirstArgs>(args?: SelectSubset<T, companyFindFirstArgs<ExtArgs>>): Prisma__companyClient<$Result.GetResult<Prisma.$companyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Company that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {companyFindFirstOrThrowArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends companyFindFirstOrThrowArgs>(args?: SelectSubset<T, companyFindFirstOrThrowArgs<ExtArgs>>): Prisma__companyClient<$Result.GetResult<Prisma.$companyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Companies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {companyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Companies
     * const companies = await prisma.company.findMany()
     * 
     * // Get first 10 Companies
     * const companies = await prisma.company.findMany({ take: 10 })
     * 
     * // Only select the `id_company`
     * const companyWithId_companyOnly = await prisma.company.findMany({ select: { id_company: true } })
     * 
     */
    findMany<T extends companyFindManyArgs>(args?: SelectSubset<T, companyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$companyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Company.
     * @param {companyCreateArgs} args - Arguments to create a Company.
     * @example
     * // Create one Company
     * const Company = await prisma.company.create({
     *   data: {
     *     // ... data to create a Company
     *   }
     * })
     * 
     */
    create<T extends companyCreateArgs>(args: SelectSubset<T, companyCreateArgs<ExtArgs>>): Prisma__companyClient<$Result.GetResult<Prisma.$companyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Companies.
     * @param {companyCreateManyArgs} args - Arguments to create many Companies.
     * @example
     * // Create many Companies
     * const company = await prisma.company.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends companyCreateManyArgs>(args?: SelectSubset<T, companyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Companies and returns the data saved in the database.
     * @param {companyCreateManyAndReturnArgs} args - Arguments to create many Companies.
     * @example
     * // Create many Companies
     * const company = await prisma.company.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Companies and only return the `id_company`
     * const companyWithId_companyOnly = await prisma.company.createManyAndReturn({
     *   select: { id_company: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends companyCreateManyAndReturnArgs>(args?: SelectSubset<T, companyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$companyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Company.
     * @param {companyDeleteArgs} args - Arguments to delete one Company.
     * @example
     * // Delete one Company
     * const Company = await prisma.company.delete({
     *   where: {
     *     // ... filter to delete one Company
     *   }
     * })
     * 
     */
    delete<T extends companyDeleteArgs>(args: SelectSubset<T, companyDeleteArgs<ExtArgs>>): Prisma__companyClient<$Result.GetResult<Prisma.$companyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Company.
     * @param {companyUpdateArgs} args - Arguments to update one Company.
     * @example
     * // Update one Company
     * const company = await prisma.company.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends companyUpdateArgs>(args: SelectSubset<T, companyUpdateArgs<ExtArgs>>): Prisma__companyClient<$Result.GetResult<Prisma.$companyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Companies.
     * @param {companyDeleteManyArgs} args - Arguments to filter Companies to delete.
     * @example
     * // Delete a few Companies
     * const { count } = await prisma.company.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends companyDeleteManyArgs>(args?: SelectSubset<T, companyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Companies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {companyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Companies
     * const company = await prisma.company.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends companyUpdateManyArgs>(args: SelectSubset<T, companyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Companies and returns the data updated in the database.
     * @param {companyUpdateManyAndReturnArgs} args - Arguments to update many Companies.
     * @example
     * // Update many Companies
     * const company = await prisma.company.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Companies and only return the `id_company`
     * const companyWithId_companyOnly = await prisma.company.updateManyAndReturn({
     *   select: { id_company: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends companyUpdateManyAndReturnArgs>(args: SelectSubset<T, companyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$companyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Company.
     * @param {companyUpsertArgs} args - Arguments to update or create a Company.
     * @example
     * // Update or create a Company
     * const company = await prisma.company.upsert({
     *   create: {
     *     // ... data to create a Company
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Company we want to update
     *   }
     * })
     */
    upsert<T extends companyUpsertArgs>(args: SelectSubset<T, companyUpsertArgs<ExtArgs>>): Prisma__companyClient<$Result.GetResult<Prisma.$companyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Companies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {companyCountArgs} args - Arguments to filter Companies to count.
     * @example
     * // Count the number of Companies
     * const count = await prisma.company.count({
     *   where: {
     *     // ... the filter for the Companies we want to count
     *   }
     * })
    **/
    count<T extends companyCountArgs>(
      args?: Subset<T, companyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CompanyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Company.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CompanyAggregateArgs>(args: Subset<T, CompanyAggregateArgs>): Prisma.PrismaPromise<GetCompanyAggregateType<T>>

    /**
     * Group by Company.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {companyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends companyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: companyGroupByArgs['orderBy'] }
        : { orderBy?: companyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, companyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCompanyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the company model
   */
  readonly fields: companyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for company.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__companyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    banishment<T extends company$banishmentArgs<ExtArgs> = {}>(args?: Subset<T, company$banishmentArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$banishmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    job_offer<T extends company$job_offerArgs<ExtArgs> = {}>(args?: Subset<T, company$job_offerArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$job_offerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the company model
   */
  interface companyFieldRefs {
    readonly id_company: FieldRef<"company", 'Int'>
    readonly name: FieldRef<"company", 'String'>
    readonly description: FieldRef<"company", 'String'>
    readonly website: FieldRef<"company", 'String'>
    readonly created_at: FieldRef<"company", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * company findUnique
   */
  export type companyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the company
     */
    select?: companySelect<ExtArgs> | null
    /**
     * Omit specific fields from the company
     */
    omit?: companyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: companyInclude<ExtArgs> | null
    /**
     * Filter, which company to fetch.
     */
    where: companyWhereUniqueInput
  }

  /**
   * company findUniqueOrThrow
   */
  export type companyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the company
     */
    select?: companySelect<ExtArgs> | null
    /**
     * Omit specific fields from the company
     */
    omit?: companyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: companyInclude<ExtArgs> | null
    /**
     * Filter, which company to fetch.
     */
    where: companyWhereUniqueInput
  }

  /**
   * company findFirst
   */
  export type companyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the company
     */
    select?: companySelect<ExtArgs> | null
    /**
     * Omit specific fields from the company
     */
    omit?: companyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: companyInclude<ExtArgs> | null
    /**
     * Filter, which company to fetch.
     */
    where?: companyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of companies to fetch.
     */
    orderBy?: companyOrderByWithRelationInput | companyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for companies.
     */
    cursor?: companyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of companies.
     */
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * company findFirstOrThrow
   */
  export type companyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the company
     */
    select?: companySelect<ExtArgs> | null
    /**
     * Omit specific fields from the company
     */
    omit?: companyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: companyInclude<ExtArgs> | null
    /**
     * Filter, which company to fetch.
     */
    where?: companyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of companies to fetch.
     */
    orderBy?: companyOrderByWithRelationInput | companyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for companies.
     */
    cursor?: companyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of companies.
     */
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * company findMany
   */
  export type companyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the company
     */
    select?: companySelect<ExtArgs> | null
    /**
     * Omit specific fields from the company
     */
    omit?: companyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: companyInclude<ExtArgs> | null
    /**
     * Filter, which companies to fetch.
     */
    where?: companyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of companies to fetch.
     */
    orderBy?: companyOrderByWithRelationInput | companyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing companies.
     */
    cursor?: companyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` companies.
     */
    skip?: number
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * company create
   */
  export type companyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the company
     */
    select?: companySelect<ExtArgs> | null
    /**
     * Omit specific fields from the company
     */
    omit?: companyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: companyInclude<ExtArgs> | null
    /**
     * The data needed to create a company.
     */
    data: XOR<companyCreateInput, companyUncheckedCreateInput>
  }

  /**
   * company createMany
   */
  export type companyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many companies.
     */
    data: companyCreateManyInput | companyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * company createManyAndReturn
   */
  export type companyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the company
     */
    select?: companySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the company
     */
    omit?: companyOmit<ExtArgs> | null
    /**
     * The data used to create many companies.
     */
    data: companyCreateManyInput | companyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * company update
   */
  export type companyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the company
     */
    select?: companySelect<ExtArgs> | null
    /**
     * Omit specific fields from the company
     */
    omit?: companyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: companyInclude<ExtArgs> | null
    /**
     * The data needed to update a company.
     */
    data: XOR<companyUpdateInput, companyUncheckedUpdateInput>
    /**
     * Choose, which company to update.
     */
    where: companyWhereUniqueInput
  }

  /**
   * company updateMany
   */
  export type companyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update companies.
     */
    data: XOR<companyUpdateManyMutationInput, companyUncheckedUpdateManyInput>
    /**
     * Filter which companies to update
     */
    where?: companyWhereInput
    /**
     * Limit how many companies to update.
     */
    limit?: number
  }

  /**
   * company updateManyAndReturn
   */
  export type companyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the company
     */
    select?: companySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the company
     */
    omit?: companyOmit<ExtArgs> | null
    /**
     * The data used to update companies.
     */
    data: XOR<companyUpdateManyMutationInput, companyUncheckedUpdateManyInput>
    /**
     * Filter which companies to update
     */
    where?: companyWhereInput
    /**
     * Limit how many companies to update.
     */
    limit?: number
  }

  /**
   * company upsert
   */
  export type companyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the company
     */
    select?: companySelect<ExtArgs> | null
    /**
     * Omit specific fields from the company
     */
    omit?: companyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: companyInclude<ExtArgs> | null
    /**
     * The filter to search for the company to update in case it exists.
     */
    where: companyWhereUniqueInput
    /**
     * In case the company found by the `where` argument doesn't exist, create a new company with this data.
     */
    create: XOR<companyCreateInput, companyUncheckedCreateInput>
    /**
     * In case the company was found with the provided `where` argument, update it with this data.
     */
    update: XOR<companyUpdateInput, companyUncheckedUpdateInput>
  }

  /**
   * company delete
   */
  export type companyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the company
     */
    select?: companySelect<ExtArgs> | null
    /**
     * Omit specific fields from the company
     */
    omit?: companyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: companyInclude<ExtArgs> | null
    /**
     * Filter which company to delete.
     */
    where: companyWhereUniqueInput
  }

  /**
   * company deleteMany
   */
  export type companyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which companies to delete
     */
    where?: companyWhereInput
    /**
     * Limit how many companies to delete.
     */
    limit?: number
  }

  /**
   * company.banishment
   */
  export type company$banishmentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the banishment
     */
    select?: banishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the banishment
     */
    omit?: banishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: banishmentInclude<ExtArgs> | null
    where?: banishmentWhereInput
    orderBy?: banishmentOrderByWithRelationInput | banishmentOrderByWithRelationInput[]
    cursor?: banishmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BanishmentScalarFieldEnum | BanishmentScalarFieldEnum[]
  }

  /**
   * company.job_offer
   */
  export type company$job_offerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the job_offer
     */
    select?: job_offerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the job_offer
     */
    omit?: job_offerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: job_offerInclude<ExtArgs> | null
    where?: job_offerWhereInput
    orderBy?: job_offerOrderByWithRelationInput | job_offerOrderByWithRelationInput[]
    cursor?: job_offerWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Job_offerScalarFieldEnum | Job_offerScalarFieldEnum[]
  }

  /**
   * company without action
   */
  export type companyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the company
     */
    select?: companySelect<ExtArgs> | null
    /**
     * Omit specific fields from the company
     */
    omit?: companyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: companyInclude<ExtArgs> | null
  }


  /**
   * Model job_offer
   */

  export type AggregateJob_offer = {
    _count: Job_offerCountAggregateOutputType | null
    _avg: Job_offerAvgAggregateOutputType | null
    _sum: Job_offerSumAggregateOutputType | null
    _min: Job_offerMinAggregateOutputType | null
    _max: Job_offerMaxAggregateOutputType | null
  }

  export type Job_offerAvgAggregateOutputType = {
    id_job_offer: number | null
    id_company: number | null
  }

  export type Job_offerSumAggregateOutputType = {
    id_job_offer: number | null
    id_company: number | null
  }

  export type Job_offerMinAggregateOutputType = {
    id_job_offer: number | null
    title: string | null
    description: string | null
    location: string | null
    contract_type: string | null
    published_at: Date | null
    id_company: number | null
  }

  export type Job_offerMaxAggregateOutputType = {
    id_job_offer: number | null
    title: string | null
    description: string | null
    location: string | null
    contract_type: string | null
    published_at: Date | null
    id_company: number | null
  }

  export type Job_offerCountAggregateOutputType = {
    id_job_offer: number
    title: number
    description: number
    location: number
    contract_type: number
    published_at: number
    id_company: number
    _all: number
  }


  export type Job_offerAvgAggregateInputType = {
    id_job_offer?: true
    id_company?: true
  }

  export type Job_offerSumAggregateInputType = {
    id_job_offer?: true
    id_company?: true
  }

  export type Job_offerMinAggregateInputType = {
    id_job_offer?: true
    title?: true
    description?: true
    location?: true
    contract_type?: true
    published_at?: true
    id_company?: true
  }

  export type Job_offerMaxAggregateInputType = {
    id_job_offer?: true
    title?: true
    description?: true
    location?: true
    contract_type?: true
    published_at?: true
    id_company?: true
  }

  export type Job_offerCountAggregateInputType = {
    id_job_offer?: true
    title?: true
    description?: true
    location?: true
    contract_type?: true
    published_at?: true
    id_company?: true
    _all?: true
  }

  export type Job_offerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which job_offer to aggregate.
     */
    where?: job_offerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of job_offers to fetch.
     */
    orderBy?: job_offerOrderByWithRelationInput | job_offerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: job_offerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` job_offers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` job_offers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned job_offers
    **/
    _count?: true | Job_offerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Job_offerAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Job_offerSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Job_offerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Job_offerMaxAggregateInputType
  }

  export type GetJob_offerAggregateType<T extends Job_offerAggregateArgs> = {
        [P in keyof T & keyof AggregateJob_offer]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateJob_offer[P]>
      : GetScalarType<T[P], AggregateJob_offer[P]>
  }




  export type job_offerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: job_offerWhereInput
    orderBy?: job_offerOrderByWithAggregationInput | job_offerOrderByWithAggregationInput[]
    by: Job_offerScalarFieldEnum[] | Job_offerScalarFieldEnum
    having?: job_offerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Job_offerCountAggregateInputType | true
    _avg?: Job_offerAvgAggregateInputType
    _sum?: Job_offerSumAggregateInputType
    _min?: Job_offerMinAggregateInputType
    _max?: Job_offerMaxAggregateInputType
  }

  export type Job_offerGroupByOutputType = {
    id_job_offer: number
    title: string
    description: string
    location: string
    contract_type: string
    published_at: Date
    id_company: number
    _count: Job_offerCountAggregateOutputType | null
    _avg: Job_offerAvgAggregateOutputType | null
    _sum: Job_offerSumAggregateOutputType | null
    _min: Job_offerMinAggregateOutputType | null
    _max: Job_offerMaxAggregateOutputType | null
  }

  type GetJob_offerGroupByPayload<T extends job_offerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Job_offerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Job_offerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Job_offerGroupByOutputType[P]>
            : GetScalarType<T[P], Job_offerGroupByOutputType[P]>
        }
      >
    >


  export type job_offerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_job_offer?: boolean
    title?: boolean
    description?: boolean
    location?: boolean
    contract_type?: boolean
    published_at?: boolean
    id_company?: boolean
    apply?: boolean | job_offer$applyArgs<ExtArgs>
    company?: boolean | companyDefaultArgs<ExtArgs>
    _count?: boolean | Job_offerCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["job_offer"]>

  export type job_offerSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_job_offer?: boolean
    title?: boolean
    description?: boolean
    location?: boolean
    contract_type?: boolean
    published_at?: boolean
    id_company?: boolean
    company?: boolean | companyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["job_offer"]>

  export type job_offerSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_job_offer?: boolean
    title?: boolean
    description?: boolean
    location?: boolean
    contract_type?: boolean
    published_at?: boolean
    id_company?: boolean
    company?: boolean | companyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["job_offer"]>

  export type job_offerSelectScalar = {
    id_job_offer?: boolean
    title?: boolean
    description?: boolean
    location?: boolean
    contract_type?: boolean
    published_at?: boolean
    id_company?: boolean
  }

  export type job_offerOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_job_offer" | "title" | "description" | "location" | "contract_type" | "published_at" | "id_company", ExtArgs["result"]["job_offer"]>
  export type job_offerInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    apply?: boolean | job_offer$applyArgs<ExtArgs>
    company?: boolean | companyDefaultArgs<ExtArgs>
    _count?: boolean | Job_offerCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type job_offerIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    company?: boolean | companyDefaultArgs<ExtArgs>
  }
  export type job_offerIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    company?: boolean | companyDefaultArgs<ExtArgs>
  }

  export type $job_offerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "job_offer"
    objects: {
      apply: Prisma.$applyPayload<ExtArgs>[]
      company: Prisma.$companyPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id_job_offer: number
      title: string
      description: string
      location: string
      contract_type: string
      published_at: Date
      id_company: number
    }, ExtArgs["result"]["job_offer"]>
    composites: {}
  }

  type job_offerGetPayload<S extends boolean | null | undefined | job_offerDefaultArgs> = $Result.GetResult<Prisma.$job_offerPayload, S>

  type job_offerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<job_offerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Job_offerCountAggregateInputType | true
    }

  export interface job_offerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['job_offer'], meta: { name: 'job_offer' } }
    /**
     * Find zero or one Job_offer that matches the filter.
     * @param {job_offerFindUniqueArgs} args - Arguments to find a Job_offer
     * @example
     * // Get one Job_offer
     * const job_offer = await prisma.job_offer.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends job_offerFindUniqueArgs>(args: SelectSubset<T, job_offerFindUniqueArgs<ExtArgs>>): Prisma__job_offerClient<$Result.GetResult<Prisma.$job_offerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Job_offer that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {job_offerFindUniqueOrThrowArgs} args - Arguments to find a Job_offer
     * @example
     * // Get one Job_offer
     * const job_offer = await prisma.job_offer.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends job_offerFindUniqueOrThrowArgs>(args: SelectSubset<T, job_offerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__job_offerClient<$Result.GetResult<Prisma.$job_offerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Job_offer that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {job_offerFindFirstArgs} args - Arguments to find a Job_offer
     * @example
     * // Get one Job_offer
     * const job_offer = await prisma.job_offer.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends job_offerFindFirstArgs>(args?: SelectSubset<T, job_offerFindFirstArgs<ExtArgs>>): Prisma__job_offerClient<$Result.GetResult<Prisma.$job_offerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Job_offer that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {job_offerFindFirstOrThrowArgs} args - Arguments to find a Job_offer
     * @example
     * // Get one Job_offer
     * const job_offer = await prisma.job_offer.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends job_offerFindFirstOrThrowArgs>(args?: SelectSubset<T, job_offerFindFirstOrThrowArgs<ExtArgs>>): Prisma__job_offerClient<$Result.GetResult<Prisma.$job_offerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Job_offers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {job_offerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Job_offers
     * const job_offers = await prisma.job_offer.findMany()
     * 
     * // Get first 10 Job_offers
     * const job_offers = await prisma.job_offer.findMany({ take: 10 })
     * 
     * // Only select the `id_job_offer`
     * const job_offerWithId_job_offerOnly = await prisma.job_offer.findMany({ select: { id_job_offer: true } })
     * 
     */
    findMany<T extends job_offerFindManyArgs>(args?: SelectSubset<T, job_offerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$job_offerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Job_offer.
     * @param {job_offerCreateArgs} args - Arguments to create a Job_offer.
     * @example
     * // Create one Job_offer
     * const Job_offer = await prisma.job_offer.create({
     *   data: {
     *     // ... data to create a Job_offer
     *   }
     * })
     * 
     */
    create<T extends job_offerCreateArgs>(args: SelectSubset<T, job_offerCreateArgs<ExtArgs>>): Prisma__job_offerClient<$Result.GetResult<Prisma.$job_offerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Job_offers.
     * @param {job_offerCreateManyArgs} args - Arguments to create many Job_offers.
     * @example
     * // Create many Job_offers
     * const job_offer = await prisma.job_offer.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends job_offerCreateManyArgs>(args?: SelectSubset<T, job_offerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Job_offers and returns the data saved in the database.
     * @param {job_offerCreateManyAndReturnArgs} args - Arguments to create many Job_offers.
     * @example
     * // Create many Job_offers
     * const job_offer = await prisma.job_offer.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Job_offers and only return the `id_job_offer`
     * const job_offerWithId_job_offerOnly = await prisma.job_offer.createManyAndReturn({
     *   select: { id_job_offer: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends job_offerCreateManyAndReturnArgs>(args?: SelectSubset<T, job_offerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$job_offerPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Job_offer.
     * @param {job_offerDeleteArgs} args - Arguments to delete one Job_offer.
     * @example
     * // Delete one Job_offer
     * const Job_offer = await prisma.job_offer.delete({
     *   where: {
     *     // ... filter to delete one Job_offer
     *   }
     * })
     * 
     */
    delete<T extends job_offerDeleteArgs>(args: SelectSubset<T, job_offerDeleteArgs<ExtArgs>>): Prisma__job_offerClient<$Result.GetResult<Prisma.$job_offerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Job_offer.
     * @param {job_offerUpdateArgs} args - Arguments to update one Job_offer.
     * @example
     * // Update one Job_offer
     * const job_offer = await prisma.job_offer.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends job_offerUpdateArgs>(args: SelectSubset<T, job_offerUpdateArgs<ExtArgs>>): Prisma__job_offerClient<$Result.GetResult<Prisma.$job_offerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Job_offers.
     * @param {job_offerDeleteManyArgs} args - Arguments to filter Job_offers to delete.
     * @example
     * // Delete a few Job_offers
     * const { count } = await prisma.job_offer.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends job_offerDeleteManyArgs>(args?: SelectSubset<T, job_offerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Job_offers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {job_offerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Job_offers
     * const job_offer = await prisma.job_offer.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends job_offerUpdateManyArgs>(args: SelectSubset<T, job_offerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Job_offers and returns the data updated in the database.
     * @param {job_offerUpdateManyAndReturnArgs} args - Arguments to update many Job_offers.
     * @example
     * // Update many Job_offers
     * const job_offer = await prisma.job_offer.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Job_offers and only return the `id_job_offer`
     * const job_offerWithId_job_offerOnly = await prisma.job_offer.updateManyAndReturn({
     *   select: { id_job_offer: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends job_offerUpdateManyAndReturnArgs>(args: SelectSubset<T, job_offerUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$job_offerPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Job_offer.
     * @param {job_offerUpsertArgs} args - Arguments to update or create a Job_offer.
     * @example
     * // Update or create a Job_offer
     * const job_offer = await prisma.job_offer.upsert({
     *   create: {
     *     // ... data to create a Job_offer
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Job_offer we want to update
     *   }
     * })
     */
    upsert<T extends job_offerUpsertArgs>(args: SelectSubset<T, job_offerUpsertArgs<ExtArgs>>): Prisma__job_offerClient<$Result.GetResult<Prisma.$job_offerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Job_offers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {job_offerCountArgs} args - Arguments to filter Job_offers to count.
     * @example
     * // Count the number of Job_offers
     * const count = await prisma.job_offer.count({
     *   where: {
     *     // ... the filter for the Job_offers we want to count
     *   }
     * })
    **/
    count<T extends job_offerCountArgs>(
      args?: Subset<T, job_offerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Job_offerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Job_offer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Job_offerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Job_offerAggregateArgs>(args: Subset<T, Job_offerAggregateArgs>): Prisma.PrismaPromise<GetJob_offerAggregateType<T>>

    /**
     * Group by Job_offer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {job_offerGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends job_offerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: job_offerGroupByArgs['orderBy'] }
        : { orderBy?: job_offerGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, job_offerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetJob_offerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the job_offer model
   */
  readonly fields: job_offerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for job_offer.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__job_offerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    apply<T extends job_offer$applyArgs<ExtArgs> = {}>(args?: Subset<T, job_offer$applyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$applyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    company<T extends companyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, companyDefaultArgs<ExtArgs>>): Prisma__companyClient<$Result.GetResult<Prisma.$companyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the job_offer model
   */
  interface job_offerFieldRefs {
    readonly id_job_offer: FieldRef<"job_offer", 'Int'>
    readonly title: FieldRef<"job_offer", 'String'>
    readonly description: FieldRef<"job_offer", 'String'>
    readonly location: FieldRef<"job_offer", 'String'>
    readonly contract_type: FieldRef<"job_offer", 'String'>
    readonly published_at: FieldRef<"job_offer", 'DateTime'>
    readonly id_company: FieldRef<"job_offer", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * job_offer findUnique
   */
  export type job_offerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the job_offer
     */
    select?: job_offerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the job_offer
     */
    omit?: job_offerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: job_offerInclude<ExtArgs> | null
    /**
     * Filter, which job_offer to fetch.
     */
    where: job_offerWhereUniqueInput
  }

  /**
   * job_offer findUniqueOrThrow
   */
  export type job_offerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the job_offer
     */
    select?: job_offerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the job_offer
     */
    omit?: job_offerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: job_offerInclude<ExtArgs> | null
    /**
     * Filter, which job_offer to fetch.
     */
    where: job_offerWhereUniqueInput
  }

  /**
   * job_offer findFirst
   */
  export type job_offerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the job_offer
     */
    select?: job_offerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the job_offer
     */
    omit?: job_offerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: job_offerInclude<ExtArgs> | null
    /**
     * Filter, which job_offer to fetch.
     */
    where?: job_offerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of job_offers to fetch.
     */
    orderBy?: job_offerOrderByWithRelationInput | job_offerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for job_offers.
     */
    cursor?: job_offerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` job_offers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` job_offers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of job_offers.
     */
    distinct?: Job_offerScalarFieldEnum | Job_offerScalarFieldEnum[]
  }

  /**
   * job_offer findFirstOrThrow
   */
  export type job_offerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the job_offer
     */
    select?: job_offerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the job_offer
     */
    omit?: job_offerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: job_offerInclude<ExtArgs> | null
    /**
     * Filter, which job_offer to fetch.
     */
    where?: job_offerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of job_offers to fetch.
     */
    orderBy?: job_offerOrderByWithRelationInput | job_offerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for job_offers.
     */
    cursor?: job_offerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` job_offers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` job_offers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of job_offers.
     */
    distinct?: Job_offerScalarFieldEnum | Job_offerScalarFieldEnum[]
  }

  /**
   * job_offer findMany
   */
  export type job_offerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the job_offer
     */
    select?: job_offerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the job_offer
     */
    omit?: job_offerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: job_offerInclude<ExtArgs> | null
    /**
     * Filter, which job_offers to fetch.
     */
    where?: job_offerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of job_offers to fetch.
     */
    orderBy?: job_offerOrderByWithRelationInput | job_offerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing job_offers.
     */
    cursor?: job_offerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` job_offers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` job_offers.
     */
    skip?: number
    distinct?: Job_offerScalarFieldEnum | Job_offerScalarFieldEnum[]
  }

  /**
   * job_offer create
   */
  export type job_offerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the job_offer
     */
    select?: job_offerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the job_offer
     */
    omit?: job_offerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: job_offerInclude<ExtArgs> | null
    /**
     * The data needed to create a job_offer.
     */
    data: XOR<job_offerCreateInput, job_offerUncheckedCreateInput>
  }

  /**
   * job_offer createMany
   */
  export type job_offerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many job_offers.
     */
    data: job_offerCreateManyInput | job_offerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * job_offer createManyAndReturn
   */
  export type job_offerCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the job_offer
     */
    select?: job_offerSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the job_offer
     */
    omit?: job_offerOmit<ExtArgs> | null
    /**
     * The data used to create many job_offers.
     */
    data: job_offerCreateManyInput | job_offerCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: job_offerIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * job_offer update
   */
  export type job_offerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the job_offer
     */
    select?: job_offerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the job_offer
     */
    omit?: job_offerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: job_offerInclude<ExtArgs> | null
    /**
     * The data needed to update a job_offer.
     */
    data: XOR<job_offerUpdateInput, job_offerUncheckedUpdateInput>
    /**
     * Choose, which job_offer to update.
     */
    where: job_offerWhereUniqueInput
  }

  /**
   * job_offer updateMany
   */
  export type job_offerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update job_offers.
     */
    data: XOR<job_offerUpdateManyMutationInput, job_offerUncheckedUpdateManyInput>
    /**
     * Filter which job_offers to update
     */
    where?: job_offerWhereInput
    /**
     * Limit how many job_offers to update.
     */
    limit?: number
  }

  /**
   * job_offer updateManyAndReturn
   */
  export type job_offerUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the job_offer
     */
    select?: job_offerSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the job_offer
     */
    omit?: job_offerOmit<ExtArgs> | null
    /**
     * The data used to update job_offers.
     */
    data: XOR<job_offerUpdateManyMutationInput, job_offerUncheckedUpdateManyInput>
    /**
     * Filter which job_offers to update
     */
    where?: job_offerWhereInput
    /**
     * Limit how many job_offers to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: job_offerIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * job_offer upsert
   */
  export type job_offerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the job_offer
     */
    select?: job_offerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the job_offer
     */
    omit?: job_offerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: job_offerInclude<ExtArgs> | null
    /**
     * The filter to search for the job_offer to update in case it exists.
     */
    where: job_offerWhereUniqueInput
    /**
     * In case the job_offer found by the `where` argument doesn't exist, create a new job_offer with this data.
     */
    create: XOR<job_offerCreateInput, job_offerUncheckedCreateInput>
    /**
     * In case the job_offer was found with the provided `where` argument, update it with this data.
     */
    update: XOR<job_offerUpdateInput, job_offerUncheckedUpdateInput>
  }

  /**
   * job_offer delete
   */
  export type job_offerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the job_offer
     */
    select?: job_offerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the job_offer
     */
    omit?: job_offerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: job_offerInclude<ExtArgs> | null
    /**
     * Filter which job_offer to delete.
     */
    where: job_offerWhereUniqueInput
  }

  /**
   * job_offer deleteMany
   */
  export type job_offerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which job_offers to delete
     */
    where?: job_offerWhereInput
    /**
     * Limit how many job_offers to delete.
     */
    limit?: number
  }

  /**
   * job_offer.apply
   */
  export type job_offer$applyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the apply
     */
    select?: applySelect<ExtArgs> | null
    /**
     * Omit specific fields from the apply
     */
    omit?: applyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: applyInclude<ExtArgs> | null
    where?: applyWhereInput
    orderBy?: applyOrderByWithRelationInput | applyOrderByWithRelationInput[]
    cursor?: applyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ApplyScalarFieldEnum | ApplyScalarFieldEnum[]
  }

  /**
   * job_offer without action
   */
  export type job_offerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the job_offer
     */
    select?: job_offerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the job_offer
     */
    omit?: job_offerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: job_offerInclude<ExtArgs> | null
  }


  /**
   * Model role_user
   */

  export type AggregateRole_user = {
    _count: Role_userCountAggregateOutputType | null
    _avg: Role_userAvgAggregateOutputType | null
    _sum: Role_userSumAggregateOutputType | null
    _min: Role_userMinAggregateOutputType | null
    _max: Role_userMaxAggregateOutputType | null
  }

  export type Role_userAvgAggregateOutputType = {
    id_role_user: number | null
  }

  export type Role_userSumAggregateOutputType = {
    id_role_user: number | null
  }

  export type Role_userMinAggregateOutputType = {
    id_role_user: number | null
    role_user: string | null
  }

  export type Role_userMaxAggregateOutputType = {
    id_role_user: number | null
    role_user: string | null
  }

  export type Role_userCountAggregateOutputType = {
    id_role_user: number
    role_user: number
    _all: number
  }


  export type Role_userAvgAggregateInputType = {
    id_role_user?: true
  }

  export type Role_userSumAggregateInputType = {
    id_role_user?: true
  }

  export type Role_userMinAggregateInputType = {
    id_role_user?: true
    role_user?: true
  }

  export type Role_userMaxAggregateInputType = {
    id_role_user?: true
    role_user?: true
  }

  export type Role_userCountAggregateInputType = {
    id_role_user?: true
    role_user?: true
    _all?: true
  }

  export type Role_userAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which role_user to aggregate.
     */
    where?: role_userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of role_users to fetch.
     */
    orderBy?: role_userOrderByWithRelationInput | role_userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: role_userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` role_users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` role_users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned role_users
    **/
    _count?: true | Role_userCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Role_userAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Role_userSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Role_userMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Role_userMaxAggregateInputType
  }

  export type GetRole_userAggregateType<T extends Role_userAggregateArgs> = {
        [P in keyof T & keyof AggregateRole_user]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRole_user[P]>
      : GetScalarType<T[P], AggregateRole_user[P]>
  }




  export type role_userGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: role_userWhereInput
    orderBy?: role_userOrderByWithAggregationInput | role_userOrderByWithAggregationInput[]
    by: Role_userScalarFieldEnum[] | Role_userScalarFieldEnum
    having?: role_userScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Role_userCountAggregateInputType | true
    _avg?: Role_userAvgAggregateInputType
    _sum?: Role_userSumAggregateInputType
    _min?: Role_userMinAggregateInputType
    _max?: Role_userMaxAggregateInputType
  }

  export type Role_userGroupByOutputType = {
    id_role_user: number
    role_user: string
    _count: Role_userCountAggregateOutputType | null
    _avg: Role_userAvgAggregateOutputType | null
    _sum: Role_userSumAggregateOutputType | null
    _min: Role_userMinAggregateOutputType | null
    _max: Role_userMaxAggregateOutputType | null
  }

  type GetRole_userGroupByPayload<T extends role_userGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Role_userGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Role_userGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Role_userGroupByOutputType[P]>
            : GetScalarType<T[P], Role_userGroupByOutputType[P]>
        }
      >
    >


  export type role_userSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_role_user?: boolean
    role_user?: boolean
    user_?: boolean | role_user$user_Args<ExtArgs>
    _count?: boolean | Role_userCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["role_user"]>

  export type role_userSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_role_user?: boolean
    role_user?: boolean
  }, ExtArgs["result"]["role_user"]>

  export type role_userSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_role_user?: boolean
    role_user?: boolean
  }, ExtArgs["result"]["role_user"]>

  export type role_userSelectScalar = {
    id_role_user?: boolean
    role_user?: boolean
  }

  export type role_userOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_role_user" | "role_user", ExtArgs["result"]["role_user"]>
  export type role_userInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user_?: boolean | role_user$user_Args<ExtArgs>
    _count?: boolean | Role_userCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type role_userIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type role_userIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $role_userPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "role_user"
    objects: {
      user_: Prisma.$user_Payload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id_role_user: number
      role_user: string
    }, ExtArgs["result"]["role_user"]>
    composites: {}
  }

  type role_userGetPayload<S extends boolean | null | undefined | role_userDefaultArgs> = $Result.GetResult<Prisma.$role_userPayload, S>

  type role_userCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<role_userFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Role_userCountAggregateInputType | true
    }

  export interface role_userDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['role_user'], meta: { name: 'role_user' } }
    /**
     * Find zero or one Role_user that matches the filter.
     * @param {role_userFindUniqueArgs} args - Arguments to find a Role_user
     * @example
     * // Get one Role_user
     * const role_user = await prisma.role_user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends role_userFindUniqueArgs>(args: SelectSubset<T, role_userFindUniqueArgs<ExtArgs>>): Prisma__role_userClient<$Result.GetResult<Prisma.$role_userPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Role_user that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {role_userFindUniqueOrThrowArgs} args - Arguments to find a Role_user
     * @example
     * // Get one Role_user
     * const role_user = await prisma.role_user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends role_userFindUniqueOrThrowArgs>(args: SelectSubset<T, role_userFindUniqueOrThrowArgs<ExtArgs>>): Prisma__role_userClient<$Result.GetResult<Prisma.$role_userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role_user that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {role_userFindFirstArgs} args - Arguments to find a Role_user
     * @example
     * // Get one Role_user
     * const role_user = await prisma.role_user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends role_userFindFirstArgs>(args?: SelectSubset<T, role_userFindFirstArgs<ExtArgs>>): Prisma__role_userClient<$Result.GetResult<Prisma.$role_userPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role_user that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {role_userFindFirstOrThrowArgs} args - Arguments to find a Role_user
     * @example
     * // Get one Role_user
     * const role_user = await prisma.role_user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends role_userFindFirstOrThrowArgs>(args?: SelectSubset<T, role_userFindFirstOrThrowArgs<ExtArgs>>): Prisma__role_userClient<$Result.GetResult<Prisma.$role_userPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Role_users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {role_userFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Role_users
     * const role_users = await prisma.role_user.findMany()
     * 
     * // Get first 10 Role_users
     * const role_users = await prisma.role_user.findMany({ take: 10 })
     * 
     * // Only select the `id_role_user`
     * const role_userWithId_role_userOnly = await prisma.role_user.findMany({ select: { id_role_user: true } })
     * 
     */
    findMany<T extends role_userFindManyArgs>(args?: SelectSubset<T, role_userFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$role_userPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Role_user.
     * @param {role_userCreateArgs} args - Arguments to create a Role_user.
     * @example
     * // Create one Role_user
     * const Role_user = await prisma.role_user.create({
     *   data: {
     *     // ... data to create a Role_user
     *   }
     * })
     * 
     */
    create<T extends role_userCreateArgs>(args: SelectSubset<T, role_userCreateArgs<ExtArgs>>): Prisma__role_userClient<$Result.GetResult<Prisma.$role_userPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Role_users.
     * @param {role_userCreateManyArgs} args - Arguments to create many Role_users.
     * @example
     * // Create many Role_users
     * const role_user = await prisma.role_user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends role_userCreateManyArgs>(args?: SelectSubset<T, role_userCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Role_users and returns the data saved in the database.
     * @param {role_userCreateManyAndReturnArgs} args - Arguments to create many Role_users.
     * @example
     * // Create many Role_users
     * const role_user = await prisma.role_user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Role_users and only return the `id_role_user`
     * const role_userWithId_role_userOnly = await prisma.role_user.createManyAndReturn({
     *   select: { id_role_user: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends role_userCreateManyAndReturnArgs>(args?: SelectSubset<T, role_userCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$role_userPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Role_user.
     * @param {role_userDeleteArgs} args - Arguments to delete one Role_user.
     * @example
     * // Delete one Role_user
     * const Role_user = await prisma.role_user.delete({
     *   where: {
     *     // ... filter to delete one Role_user
     *   }
     * })
     * 
     */
    delete<T extends role_userDeleteArgs>(args: SelectSubset<T, role_userDeleteArgs<ExtArgs>>): Prisma__role_userClient<$Result.GetResult<Prisma.$role_userPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Role_user.
     * @param {role_userUpdateArgs} args - Arguments to update one Role_user.
     * @example
     * // Update one Role_user
     * const role_user = await prisma.role_user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends role_userUpdateArgs>(args: SelectSubset<T, role_userUpdateArgs<ExtArgs>>): Prisma__role_userClient<$Result.GetResult<Prisma.$role_userPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Role_users.
     * @param {role_userDeleteManyArgs} args - Arguments to filter Role_users to delete.
     * @example
     * // Delete a few Role_users
     * const { count } = await prisma.role_user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends role_userDeleteManyArgs>(args?: SelectSubset<T, role_userDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Role_users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {role_userUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Role_users
     * const role_user = await prisma.role_user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends role_userUpdateManyArgs>(args: SelectSubset<T, role_userUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Role_users and returns the data updated in the database.
     * @param {role_userUpdateManyAndReturnArgs} args - Arguments to update many Role_users.
     * @example
     * // Update many Role_users
     * const role_user = await prisma.role_user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Role_users and only return the `id_role_user`
     * const role_userWithId_role_userOnly = await prisma.role_user.updateManyAndReturn({
     *   select: { id_role_user: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends role_userUpdateManyAndReturnArgs>(args: SelectSubset<T, role_userUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$role_userPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Role_user.
     * @param {role_userUpsertArgs} args - Arguments to update or create a Role_user.
     * @example
     * // Update or create a Role_user
     * const role_user = await prisma.role_user.upsert({
     *   create: {
     *     // ... data to create a Role_user
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Role_user we want to update
     *   }
     * })
     */
    upsert<T extends role_userUpsertArgs>(args: SelectSubset<T, role_userUpsertArgs<ExtArgs>>): Prisma__role_userClient<$Result.GetResult<Prisma.$role_userPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Role_users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {role_userCountArgs} args - Arguments to filter Role_users to count.
     * @example
     * // Count the number of Role_users
     * const count = await prisma.role_user.count({
     *   where: {
     *     // ... the filter for the Role_users we want to count
     *   }
     * })
    **/
    count<T extends role_userCountArgs>(
      args?: Subset<T, role_userCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Role_userCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Role_user.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Role_userAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Role_userAggregateArgs>(args: Subset<T, Role_userAggregateArgs>): Prisma.PrismaPromise<GetRole_userAggregateType<T>>

    /**
     * Group by Role_user.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {role_userGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends role_userGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: role_userGroupByArgs['orderBy'] }
        : { orderBy?: role_userGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, role_userGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRole_userGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the role_user model
   */
  readonly fields: role_userFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for role_user.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__role_userClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user_<T extends role_user$user_Args<ExtArgs> = {}>(args?: Subset<T, role_user$user_Args<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$user_Payload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the role_user model
   */
  interface role_userFieldRefs {
    readonly id_role_user: FieldRef<"role_user", 'Int'>
    readonly role_user: FieldRef<"role_user", 'String'>
  }
    

  // Custom InputTypes
  /**
   * role_user findUnique
   */
  export type role_userFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role_user
     */
    select?: role_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role_user
     */
    omit?: role_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: role_userInclude<ExtArgs> | null
    /**
     * Filter, which role_user to fetch.
     */
    where: role_userWhereUniqueInput
  }

  /**
   * role_user findUniqueOrThrow
   */
  export type role_userFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role_user
     */
    select?: role_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role_user
     */
    omit?: role_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: role_userInclude<ExtArgs> | null
    /**
     * Filter, which role_user to fetch.
     */
    where: role_userWhereUniqueInput
  }

  /**
   * role_user findFirst
   */
  export type role_userFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role_user
     */
    select?: role_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role_user
     */
    omit?: role_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: role_userInclude<ExtArgs> | null
    /**
     * Filter, which role_user to fetch.
     */
    where?: role_userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of role_users to fetch.
     */
    orderBy?: role_userOrderByWithRelationInput | role_userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for role_users.
     */
    cursor?: role_userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` role_users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` role_users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of role_users.
     */
    distinct?: Role_userScalarFieldEnum | Role_userScalarFieldEnum[]
  }

  /**
   * role_user findFirstOrThrow
   */
  export type role_userFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role_user
     */
    select?: role_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role_user
     */
    omit?: role_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: role_userInclude<ExtArgs> | null
    /**
     * Filter, which role_user to fetch.
     */
    where?: role_userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of role_users to fetch.
     */
    orderBy?: role_userOrderByWithRelationInput | role_userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for role_users.
     */
    cursor?: role_userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` role_users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` role_users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of role_users.
     */
    distinct?: Role_userScalarFieldEnum | Role_userScalarFieldEnum[]
  }

  /**
   * role_user findMany
   */
  export type role_userFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role_user
     */
    select?: role_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role_user
     */
    omit?: role_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: role_userInclude<ExtArgs> | null
    /**
     * Filter, which role_users to fetch.
     */
    where?: role_userWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of role_users to fetch.
     */
    orderBy?: role_userOrderByWithRelationInput | role_userOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing role_users.
     */
    cursor?: role_userWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` role_users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` role_users.
     */
    skip?: number
    distinct?: Role_userScalarFieldEnum | Role_userScalarFieldEnum[]
  }

  /**
   * role_user create
   */
  export type role_userCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role_user
     */
    select?: role_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role_user
     */
    omit?: role_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: role_userInclude<ExtArgs> | null
    /**
     * The data needed to create a role_user.
     */
    data: XOR<role_userCreateInput, role_userUncheckedCreateInput>
  }

  /**
   * role_user createMany
   */
  export type role_userCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many role_users.
     */
    data: role_userCreateManyInput | role_userCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * role_user createManyAndReturn
   */
  export type role_userCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role_user
     */
    select?: role_userSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the role_user
     */
    omit?: role_userOmit<ExtArgs> | null
    /**
     * The data used to create many role_users.
     */
    data: role_userCreateManyInput | role_userCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * role_user update
   */
  export type role_userUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role_user
     */
    select?: role_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role_user
     */
    omit?: role_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: role_userInclude<ExtArgs> | null
    /**
     * The data needed to update a role_user.
     */
    data: XOR<role_userUpdateInput, role_userUncheckedUpdateInput>
    /**
     * Choose, which role_user to update.
     */
    where: role_userWhereUniqueInput
  }

  /**
   * role_user updateMany
   */
  export type role_userUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update role_users.
     */
    data: XOR<role_userUpdateManyMutationInput, role_userUncheckedUpdateManyInput>
    /**
     * Filter which role_users to update
     */
    where?: role_userWhereInput
    /**
     * Limit how many role_users to update.
     */
    limit?: number
  }

  /**
   * role_user updateManyAndReturn
   */
  export type role_userUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role_user
     */
    select?: role_userSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the role_user
     */
    omit?: role_userOmit<ExtArgs> | null
    /**
     * The data used to update role_users.
     */
    data: XOR<role_userUpdateManyMutationInput, role_userUncheckedUpdateManyInput>
    /**
     * Filter which role_users to update
     */
    where?: role_userWhereInput
    /**
     * Limit how many role_users to update.
     */
    limit?: number
  }

  /**
   * role_user upsert
   */
  export type role_userUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role_user
     */
    select?: role_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role_user
     */
    omit?: role_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: role_userInclude<ExtArgs> | null
    /**
     * The filter to search for the role_user to update in case it exists.
     */
    where: role_userWhereUniqueInput
    /**
     * In case the role_user found by the `where` argument doesn't exist, create a new role_user with this data.
     */
    create: XOR<role_userCreateInput, role_userUncheckedCreateInput>
    /**
     * In case the role_user was found with the provided `where` argument, update it with this data.
     */
    update: XOR<role_userUpdateInput, role_userUncheckedUpdateInput>
  }

  /**
   * role_user delete
   */
  export type role_userDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role_user
     */
    select?: role_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role_user
     */
    omit?: role_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: role_userInclude<ExtArgs> | null
    /**
     * Filter which role_user to delete.
     */
    where: role_userWhereUniqueInput
  }

  /**
   * role_user deleteMany
   */
  export type role_userDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which role_users to delete
     */
    where?: role_userWhereInput
    /**
     * Limit how many role_users to delete.
     */
    limit?: number
  }

  /**
   * role_user.user_
   */
  export type role_user$user_Args<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_
     */
    select?: user_Select<ExtArgs> | null
    /**
     * Omit specific fields from the user_
     */
    omit?: user_Omit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_Include<ExtArgs> | null
    where?: user_WhereInput
    orderBy?: user_OrderByWithRelationInput | user_OrderByWithRelationInput[]
    cursor?: user_WhereUniqueInput
    take?: number
    skip?: number
    distinct?: User_ScalarFieldEnum | User_ScalarFieldEnum[]
  }

  /**
   * role_user without action
   */
  export type role_userDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the role_user
     */
    select?: role_userSelect<ExtArgs> | null
    /**
     * Omit specific fields from the role_user
     */
    omit?: role_userOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: role_userInclude<ExtArgs> | null
  }


  /**
   * Model user_
   */

  export type AggregateUser_ = {
    _count: User_CountAggregateOutputType | null
    _avg: User_AvgAggregateOutputType | null
    _sum: User_SumAggregateOutputType | null
    _min: User_MinAggregateOutputType | null
    _max: User_MaxAggregateOutputType | null
  }

  export type User_AvgAggregateOutputType = {
    id_user: number | null
    id_role_user: number | null
  }

  export type User_SumAggregateOutputType = {
    id_user: number | null
    id_role_user: number | null
  }

  export type User_MinAggregateOutputType = {
    id_user: number | null
    firstname: string | null
    lastname: string | null
    email: string | null
    password: string | null
    created_at: Date | null
    gender: string | null
    id_role_user: number | null
  }

  export type User_MaxAggregateOutputType = {
    id_user: number | null
    firstname: string | null
    lastname: string | null
    email: string | null
    password: string | null
    created_at: Date | null
    gender: string | null
    id_role_user: number | null
  }

  export type User_CountAggregateOutputType = {
    id_user: number
    firstname: number
    lastname: number
    email: number
    password: number
    created_at: number
    gender: number
    id_role_user: number
    _all: number
  }


  export type User_AvgAggregateInputType = {
    id_user?: true
    id_role_user?: true
  }

  export type User_SumAggregateInputType = {
    id_user?: true
    id_role_user?: true
  }

  export type User_MinAggregateInputType = {
    id_user?: true
    firstname?: true
    lastname?: true
    email?: true
    password?: true
    created_at?: true
    gender?: true
    id_role_user?: true
  }

  export type User_MaxAggregateInputType = {
    id_user?: true
    firstname?: true
    lastname?: true
    email?: true
    password?: true
    created_at?: true
    gender?: true
    id_role_user?: true
  }

  export type User_CountAggregateInputType = {
    id_user?: true
    firstname?: true
    lastname?: true
    email?: true
    password?: true
    created_at?: true
    gender?: true
    id_role_user?: true
    _all?: true
  }

  export type User_AggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which user_ to aggregate.
     */
    where?: user_WhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_s to fetch.
     */
    orderBy?: user_OrderByWithRelationInput | user_OrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: user_WhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_s from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_s.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned user_s
    **/
    _count?: true | User_CountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: User_AvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: User_SumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: User_MinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: User_MaxAggregateInputType
  }

  export type GetUser_AggregateType<T extends User_AggregateArgs> = {
        [P in keyof T & keyof AggregateUser_]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser_[P]>
      : GetScalarType<T[P], AggregateUser_[P]>
  }




  export type user_GroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: user_WhereInput
    orderBy?: user_OrderByWithAggregationInput | user_OrderByWithAggregationInput[]
    by: User_ScalarFieldEnum[] | User_ScalarFieldEnum
    having?: user_ScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: User_CountAggregateInputType | true
    _avg?: User_AvgAggregateInputType
    _sum?: User_SumAggregateInputType
    _min?: User_MinAggregateInputType
    _max?: User_MaxAggregateInputType
  }

  export type User_GroupByOutputType = {
    id_user: number
    firstname: string
    lastname: string
    email: string
    password: string
    created_at: Date
    gender: string | null
    id_role_user: number
    _count: User_CountAggregateOutputType | null
    _avg: User_AvgAggregateOutputType | null
    _sum: User_SumAggregateOutputType | null
    _min: User_MinAggregateOutputType | null
    _max: User_MaxAggregateOutputType | null
  }

  type GetUser_GroupByPayload<T extends user_GroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<User_GroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof User_GroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], User_GroupByOutputType[P]>
            : GetScalarType<T[P], User_GroupByOutputType[P]>
        }
      >
    >


  export type user_Select<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_user?: boolean
    firstname?: boolean
    lastname?: boolean
    email?: boolean
    password?: boolean
    created_at?: boolean
    gender?: boolean
    id_role_user?: boolean
    apply?: boolean | user_$applyArgs<ExtArgs>
    banishment_banishment_fk_adminTouser_?: boolean | user_$banishment_banishment_fk_adminTouser_Args<ExtArgs>
    banishment_banishment_fk_banished_userTouser_?: boolean | user_$banishment_banishment_fk_banished_userTouser_Args<ExtArgs>
    role_user?: boolean | role_userDefaultArgs<ExtArgs>
    _count?: boolean | User_CountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user_"]>

  export type user_SelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_user?: boolean
    firstname?: boolean
    lastname?: boolean
    email?: boolean
    password?: boolean
    created_at?: boolean
    gender?: boolean
    id_role_user?: boolean
    role_user?: boolean | role_userDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user_"]>

  export type user_SelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_user?: boolean
    firstname?: boolean
    lastname?: boolean
    email?: boolean
    password?: boolean
    created_at?: boolean
    gender?: boolean
    id_role_user?: boolean
    role_user?: boolean | role_userDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user_"]>

  export type user_SelectScalar = {
    id_user?: boolean
    firstname?: boolean
    lastname?: boolean
    email?: boolean
    password?: boolean
    created_at?: boolean
    gender?: boolean
    id_role_user?: boolean
  }

  export type user_Omit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_user" | "firstname" | "lastname" | "email" | "password" | "created_at" | "gender" | "id_role_user", ExtArgs["result"]["user_"]>
  export type user_Include<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    apply?: boolean | user_$applyArgs<ExtArgs>
    banishment_banishment_fk_adminTouser_?: boolean | user_$banishment_banishment_fk_adminTouser_Args<ExtArgs>
    banishment_banishment_fk_banished_userTouser_?: boolean | user_$banishment_banishment_fk_banished_userTouser_Args<ExtArgs>
    role_user?: boolean | role_userDefaultArgs<ExtArgs>
    _count?: boolean | User_CountOutputTypeDefaultArgs<ExtArgs>
  }
  export type user_IncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role_user?: boolean | role_userDefaultArgs<ExtArgs>
  }
  export type user_IncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role_user?: boolean | role_userDefaultArgs<ExtArgs>
  }

  export type $user_Payload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "user_"
    objects: {
      apply: Prisma.$applyPayload<ExtArgs>[]
      banishment_banishment_fk_adminTouser_: Prisma.$banishmentPayload<ExtArgs>[]
      banishment_banishment_fk_banished_userTouser_: Prisma.$banishmentPayload<ExtArgs>[]
      role_user: Prisma.$role_userPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id_user: number
      firstname: string
      lastname: string
      email: string
      password: string
      created_at: Date
      gender: string | null
      id_role_user: number
    }, ExtArgs["result"]["user_"]>
    composites: {}
  }

  type user_GetPayload<S extends boolean | null | undefined | user_DefaultArgs> = $Result.GetResult<Prisma.$user_Payload, S>

  type user_CountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<user_FindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: User_CountAggregateInputType | true
    }

  export interface user_Delegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['user_'], meta: { name: 'user_' } }
    /**
     * Find zero or one User_ that matches the filter.
     * @param {user_FindUniqueArgs} args - Arguments to find a User_
     * @example
     * // Get one User_
     * const user_ = await prisma.user_.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends user_FindUniqueArgs>(args: SelectSubset<T, user_FindUniqueArgs<ExtArgs>>): Prisma__user_Client<$Result.GetResult<Prisma.$user_Payload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User_ that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {user_FindUniqueOrThrowArgs} args - Arguments to find a User_
     * @example
     * // Get one User_
     * const user_ = await prisma.user_.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends user_FindUniqueOrThrowArgs>(args: SelectSubset<T, user_FindUniqueOrThrowArgs<ExtArgs>>): Prisma__user_Client<$Result.GetResult<Prisma.$user_Payload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User_ that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_FindFirstArgs} args - Arguments to find a User_
     * @example
     * // Get one User_
     * const user_ = await prisma.user_.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends user_FindFirstArgs>(args?: SelectSubset<T, user_FindFirstArgs<ExtArgs>>): Prisma__user_Client<$Result.GetResult<Prisma.$user_Payload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User_ that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_FindFirstOrThrowArgs} args - Arguments to find a User_
     * @example
     * // Get one User_
     * const user_ = await prisma.user_.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends user_FindFirstOrThrowArgs>(args?: SelectSubset<T, user_FindFirstOrThrowArgs<ExtArgs>>): Prisma__user_Client<$Result.GetResult<Prisma.$user_Payload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more User_s that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_FindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all User_s
     * const user_s = await prisma.user_.findMany()
     * 
     * // Get first 10 User_s
     * const user_s = await prisma.user_.findMany({ take: 10 })
     * 
     * // Only select the `id_user`
     * const user_WithId_userOnly = await prisma.user_.findMany({ select: { id_user: true } })
     * 
     */
    findMany<T extends user_FindManyArgs>(args?: SelectSubset<T, user_FindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$user_Payload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User_.
     * @param {user_CreateArgs} args - Arguments to create a User_.
     * @example
     * // Create one User_
     * const User_ = await prisma.user_.create({
     *   data: {
     *     // ... data to create a User_
     *   }
     * })
     * 
     */
    create<T extends user_CreateArgs>(args: SelectSubset<T, user_CreateArgs<ExtArgs>>): Prisma__user_Client<$Result.GetResult<Prisma.$user_Payload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many User_s.
     * @param {user_CreateManyArgs} args - Arguments to create many User_s.
     * @example
     * // Create many User_s
     * const user_ = await prisma.user_.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends user_CreateManyArgs>(args?: SelectSubset<T, user_CreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many User_s and returns the data saved in the database.
     * @param {user_CreateManyAndReturnArgs} args - Arguments to create many User_s.
     * @example
     * // Create many User_s
     * const user_ = await prisma.user_.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many User_s and only return the `id_user`
     * const user_WithId_userOnly = await prisma.user_.createManyAndReturn({
     *   select: { id_user: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends user_CreateManyAndReturnArgs>(args?: SelectSubset<T, user_CreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$user_Payload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User_.
     * @param {user_DeleteArgs} args - Arguments to delete one User_.
     * @example
     * // Delete one User_
     * const User_ = await prisma.user_.delete({
     *   where: {
     *     // ... filter to delete one User_
     *   }
     * })
     * 
     */
    delete<T extends user_DeleteArgs>(args: SelectSubset<T, user_DeleteArgs<ExtArgs>>): Prisma__user_Client<$Result.GetResult<Prisma.$user_Payload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User_.
     * @param {user_UpdateArgs} args - Arguments to update one User_.
     * @example
     * // Update one User_
     * const user_ = await prisma.user_.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends user_UpdateArgs>(args: SelectSubset<T, user_UpdateArgs<ExtArgs>>): Prisma__user_Client<$Result.GetResult<Prisma.$user_Payload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more User_s.
     * @param {user_DeleteManyArgs} args - Arguments to filter User_s to delete.
     * @example
     * // Delete a few User_s
     * const { count } = await prisma.user_.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends user_DeleteManyArgs>(args?: SelectSubset<T, user_DeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more User_s.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_UpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many User_s
     * const user_ = await prisma.user_.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends user_UpdateManyArgs>(args: SelectSubset<T, user_UpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more User_s and returns the data updated in the database.
     * @param {user_UpdateManyAndReturnArgs} args - Arguments to update many User_s.
     * @example
     * // Update many User_s
     * const user_ = await prisma.user_.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more User_s and only return the `id_user`
     * const user_WithId_userOnly = await prisma.user_.updateManyAndReturn({
     *   select: { id_user: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends user_UpdateManyAndReturnArgs>(args: SelectSubset<T, user_UpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$user_Payload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User_.
     * @param {user_UpsertArgs} args - Arguments to update or create a User_.
     * @example
     * // Update or create a User_
     * const user_ = await prisma.user_.upsert({
     *   create: {
     *     // ... data to create a User_
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User_ we want to update
     *   }
     * })
     */
    upsert<T extends user_UpsertArgs>(args: SelectSubset<T, user_UpsertArgs<ExtArgs>>): Prisma__user_Client<$Result.GetResult<Prisma.$user_Payload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of User_s.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_CountArgs} args - Arguments to filter User_s to count.
     * @example
     * // Count the number of User_s
     * const count = await prisma.user_.count({
     *   where: {
     *     // ... the filter for the User_s we want to count
     *   }
     * })
    **/
    count<T extends user_CountArgs>(
      args?: Subset<T, user_CountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], User_CountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User_.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {User_AggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends User_AggregateArgs>(args: Subset<T, User_AggregateArgs>): Prisma.PrismaPromise<GetUser_AggregateType<T>>

    /**
     * Group by User_.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {user_GroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends user_GroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: user_GroupByArgs['orderBy'] }
        : { orderBy?: user_GroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, user_GroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUser_GroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the user_ model
   */
  readonly fields: user_FieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for user_.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__user_Client<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    apply<T extends user_$applyArgs<ExtArgs> = {}>(args?: Subset<T, user_$applyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$applyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    banishment_banishment_fk_adminTouser_<T extends user_$banishment_banishment_fk_adminTouser_Args<ExtArgs> = {}>(args?: Subset<T, user_$banishment_banishment_fk_adminTouser_Args<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$banishmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    banishment_banishment_fk_banished_userTouser_<T extends user_$banishment_banishment_fk_banished_userTouser_Args<ExtArgs> = {}>(args?: Subset<T, user_$banishment_banishment_fk_banished_userTouser_Args<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$banishmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    role_user<T extends role_userDefaultArgs<ExtArgs> = {}>(args?: Subset<T, role_userDefaultArgs<ExtArgs>>): Prisma__role_userClient<$Result.GetResult<Prisma.$role_userPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the user_ model
   */
  interface user_FieldRefs {
    readonly id_user: FieldRef<"user_", 'Int'>
    readonly firstname: FieldRef<"user_", 'String'>
    readonly lastname: FieldRef<"user_", 'String'>
    readonly email: FieldRef<"user_", 'String'>
    readonly password: FieldRef<"user_", 'String'>
    readonly created_at: FieldRef<"user_", 'DateTime'>
    readonly gender: FieldRef<"user_", 'String'>
    readonly id_role_user: FieldRef<"user_", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * user_ findUnique
   */
  export type user_FindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_
     */
    select?: user_Select<ExtArgs> | null
    /**
     * Omit specific fields from the user_
     */
    omit?: user_Omit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_Include<ExtArgs> | null
    /**
     * Filter, which user_ to fetch.
     */
    where: user_WhereUniqueInput
  }

  /**
   * user_ findUniqueOrThrow
   */
  export type user_FindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_
     */
    select?: user_Select<ExtArgs> | null
    /**
     * Omit specific fields from the user_
     */
    omit?: user_Omit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_Include<ExtArgs> | null
    /**
     * Filter, which user_ to fetch.
     */
    where: user_WhereUniqueInput
  }

  /**
   * user_ findFirst
   */
  export type user_FindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_
     */
    select?: user_Select<ExtArgs> | null
    /**
     * Omit specific fields from the user_
     */
    omit?: user_Omit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_Include<ExtArgs> | null
    /**
     * Filter, which user_ to fetch.
     */
    where?: user_WhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_s to fetch.
     */
    orderBy?: user_OrderByWithRelationInput | user_OrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for user_s.
     */
    cursor?: user_WhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_s from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_s.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of user_s.
     */
    distinct?: User_ScalarFieldEnum | User_ScalarFieldEnum[]
  }

  /**
   * user_ findFirstOrThrow
   */
  export type user_FindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_
     */
    select?: user_Select<ExtArgs> | null
    /**
     * Omit specific fields from the user_
     */
    omit?: user_Omit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_Include<ExtArgs> | null
    /**
     * Filter, which user_ to fetch.
     */
    where?: user_WhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_s to fetch.
     */
    orderBy?: user_OrderByWithRelationInput | user_OrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for user_s.
     */
    cursor?: user_WhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_s from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_s.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of user_s.
     */
    distinct?: User_ScalarFieldEnum | User_ScalarFieldEnum[]
  }

  /**
   * user_ findMany
   */
  export type user_FindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_
     */
    select?: user_Select<ExtArgs> | null
    /**
     * Omit specific fields from the user_
     */
    omit?: user_Omit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_Include<ExtArgs> | null
    /**
     * Filter, which user_s to fetch.
     */
    where?: user_WhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of user_s to fetch.
     */
    orderBy?: user_OrderByWithRelationInput | user_OrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing user_s.
     */
    cursor?: user_WhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` user_s from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` user_s.
     */
    skip?: number
    distinct?: User_ScalarFieldEnum | User_ScalarFieldEnum[]
  }

  /**
   * user_ create
   */
  export type user_CreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_
     */
    select?: user_Select<ExtArgs> | null
    /**
     * Omit specific fields from the user_
     */
    omit?: user_Omit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_Include<ExtArgs> | null
    /**
     * The data needed to create a user_.
     */
    data: XOR<user_CreateInput, user_UncheckedCreateInput>
  }

  /**
   * user_ createMany
   */
  export type user_CreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many user_s.
     */
    data: user_CreateManyInput | user_CreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * user_ createManyAndReturn
   */
  export type user_CreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_
     */
    select?: user_SelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the user_
     */
    omit?: user_Omit<ExtArgs> | null
    /**
     * The data used to create many user_s.
     */
    data: user_CreateManyInput | user_CreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_IncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * user_ update
   */
  export type user_UpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_
     */
    select?: user_Select<ExtArgs> | null
    /**
     * Omit specific fields from the user_
     */
    omit?: user_Omit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_Include<ExtArgs> | null
    /**
     * The data needed to update a user_.
     */
    data: XOR<user_UpdateInput, user_UncheckedUpdateInput>
    /**
     * Choose, which user_ to update.
     */
    where: user_WhereUniqueInput
  }

  /**
   * user_ updateMany
   */
  export type user_UpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update user_s.
     */
    data: XOR<user_UpdateManyMutationInput, user_UncheckedUpdateManyInput>
    /**
     * Filter which user_s to update
     */
    where?: user_WhereInput
    /**
     * Limit how many user_s to update.
     */
    limit?: number
  }

  /**
   * user_ updateManyAndReturn
   */
  export type user_UpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_
     */
    select?: user_SelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the user_
     */
    omit?: user_Omit<ExtArgs> | null
    /**
     * The data used to update user_s.
     */
    data: XOR<user_UpdateManyMutationInput, user_UncheckedUpdateManyInput>
    /**
     * Filter which user_s to update
     */
    where?: user_WhereInput
    /**
     * Limit how many user_s to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_IncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * user_ upsert
   */
  export type user_UpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_
     */
    select?: user_Select<ExtArgs> | null
    /**
     * Omit specific fields from the user_
     */
    omit?: user_Omit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_Include<ExtArgs> | null
    /**
     * The filter to search for the user_ to update in case it exists.
     */
    where: user_WhereUniqueInput
    /**
     * In case the user_ found by the `where` argument doesn't exist, create a new user_ with this data.
     */
    create: XOR<user_CreateInput, user_UncheckedCreateInput>
    /**
     * In case the user_ was found with the provided `where` argument, update it with this data.
     */
    update: XOR<user_UpdateInput, user_UncheckedUpdateInput>
  }

  /**
   * user_ delete
   */
  export type user_DeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_
     */
    select?: user_Select<ExtArgs> | null
    /**
     * Omit specific fields from the user_
     */
    omit?: user_Omit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_Include<ExtArgs> | null
    /**
     * Filter which user_ to delete.
     */
    where: user_WhereUniqueInput
  }

  /**
   * user_ deleteMany
   */
  export type user_DeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which user_s to delete
     */
    where?: user_WhereInput
    /**
     * Limit how many user_s to delete.
     */
    limit?: number
  }

  /**
   * user_.apply
   */
  export type user_$applyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the apply
     */
    select?: applySelect<ExtArgs> | null
    /**
     * Omit specific fields from the apply
     */
    omit?: applyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: applyInclude<ExtArgs> | null
    where?: applyWhereInput
    orderBy?: applyOrderByWithRelationInput | applyOrderByWithRelationInput[]
    cursor?: applyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ApplyScalarFieldEnum | ApplyScalarFieldEnum[]
  }

  /**
   * user_.banishment_banishment_fk_adminTouser_
   */
  export type user_$banishment_banishment_fk_adminTouser_Args<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the banishment
     */
    select?: banishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the banishment
     */
    omit?: banishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: banishmentInclude<ExtArgs> | null
    where?: banishmentWhereInput
    orderBy?: banishmentOrderByWithRelationInput | banishmentOrderByWithRelationInput[]
    cursor?: banishmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BanishmentScalarFieldEnum | BanishmentScalarFieldEnum[]
  }

  /**
   * user_.banishment_banishment_fk_banished_userTouser_
   */
  export type user_$banishment_banishment_fk_banished_userTouser_Args<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the banishment
     */
    select?: banishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the banishment
     */
    omit?: banishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: banishmentInclude<ExtArgs> | null
    where?: banishmentWhereInput
    orderBy?: banishmentOrderByWithRelationInput | banishmentOrderByWithRelationInput[]
    cursor?: banishmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BanishmentScalarFieldEnum | BanishmentScalarFieldEnum[]
  }

  /**
   * user_ without action
   */
  export type user_DefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the user_
     */
    select?: user_Select<ExtArgs> | null
    /**
     * Omit specific fields from the user_
     */
    omit?: user_Omit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: user_Include<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ApplyScalarFieldEnum: {
    id_user: 'id_user',
    id_job_offer: 'id_job_offer',
    application_date: 'application_date',
    status: 'status'
  };

  export type ApplyScalarFieldEnum = (typeof ApplyScalarFieldEnum)[keyof typeof ApplyScalarFieldEnum]


  export const BanishmentScalarFieldEnum: {
    id_banishment: 'id_banishment',
    start_date: 'start_date',
    end_date: 'end_date',
    fk_banished_user: 'fk_banished_user',
    fk_banished_company: 'fk_banished_company',
    fk_admin: 'fk_admin'
  };

  export type BanishmentScalarFieldEnum = (typeof BanishmentScalarFieldEnum)[keyof typeof BanishmentScalarFieldEnum]


  export const CompanyScalarFieldEnum: {
    id_company: 'id_company',
    name: 'name',
    description: 'description',
    website: 'website',
    created_at: 'created_at'
  };

  export type CompanyScalarFieldEnum = (typeof CompanyScalarFieldEnum)[keyof typeof CompanyScalarFieldEnum]


  export const Job_offerScalarFieldEnum: {
    id_job_offer: 'id_job_offer',
    title: 'title',
    description: 'description',
    location: 'location',
    contract_type: 'contract_type',
    published_at: 'published_at',
    id_company: 'id_company'
  };

  export type Job_offerScalarFieldEnum = (typeof Job_offerScalarFieldEnum)[keyof typeof Job_offerScalarFieldEnum]


  export const Role_userScalarFieldEnum: {
    id_role_user: 'id_role_user',
    role_user: 'role_user'
  };

  export type Role_userScalarFieldEnum = (typeof Role_userScalarFieldEnum)[keyof typeof Role_userScalarFieldEnum]


  export const User_ScalarFieldEnum: {
    id_user: 'id_user',
    firstname: 'firstname',
    lastname: 'lastname',
    email: 'email',
    password: 'password',
    created_at: 'created_at',
    gender: 'gender',
    id_role_user: 'id_role_user'
  };

  export type User_ScalarFieldEnum = (typeof User_ScalarFieldEnum)[keyof typeof User_ScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type applyWhereInput = {
    AND?: applyWhereInput | applyWhereInput[]
    OR?: applyWhereInput[]
    NOT?: applyWhereInput | applyWhereInput[]
    id_user?: IntFilter<"apply"> | number
    id_job_offer?: IntFilter<"apply"> | number
    application_date?: DateTimeFilter<"apply"> | Date | string
    status?: StringFilter<"apply"> | string
    job_offer?: XOR<Job_offerScalarRelationFilter, job_offerWhereInput>
    user_?: XOR<User_ScalarRelationFilter, user_WhereInput>
  }

  export type applyOrderByWithRelationInput = {
    id_user?: SortOrder
    id_job_offer?: SortOrder
    application_date?: SortOrder
    status?: SortOrder
    job_offer?: job_offerOrderByWithRelationInput
    user_?: user_OrderByWithRelationInput
  }

  export type applyWhereUniqueInput = Prisma.AtLeast<{
    id_user_id_job_offer?: applyId_userId_job_offerCompoundUniqueInput
    AND?: applyWhereInput | applyWhereInput[]
    OR?: applyWhereInput[]
    NOT?: applyWhereInput | applyWhereInput[]
    id_user?: IntFilter<"apply"> | number
    id_job_offer?: IntFilter<"apply"> | number
    application_date?: DateTimeFilter<"apply"> | Date | string
    status?: StringFilter<"apply"> | string
    job_offer?: XOR<Job_offerScalarRelationFilter, job_offerWhereInput>
    user_?: XOR<User_ScalarRelationFilter, user_WhereInput>
  }, "id_user_id_job_offer">

  export type applyOrderByWithAggregationInput = {
    id_user?: SortOrder
    id_job_offer?: SortOrder
    application_date?: SortOrder
    status?: SortOrder
    _count?: applyCountOrderByAggregateInput
    _avg?: applyAvgOrderByAggregateInput
    _max?: applyMaxOrderByAggregateInput
    _min?: applyMinOrderByAggregateInput
    _sum?: applySumOrderByAggregateInput
  }

  export type applyScalarWhereWithAggregatesInput = {
    AND?: applyScalarWhereWithAggregatesInput | applyScalarWhereWithAggregatesInput[]
    OR?: applyScalarWhereWithAggregatesInput[]
    NOT?: applyScalarWhereWithAggregatesInput | applyScalarWhereWithAggregatesInput[]
    id_user?: IntWithAggregatesFilter<"apply"> | number
    id_job_offer?: IntWithAggregatesFilter<"apply"> | number
    application_date?: DateTimeWithAggregatesFilter<"apply"> | Date | string
    status?: StringWithAggregatesFilter<"apply"> | string
  }

  export type banishmentWhereInput = {
    AND?: banishmentWhereInput | banishmentWhereInput[]
    OR?: banishmentWhereInput[]
    NOT?: banishmentWhereInput | banishmentWhereInput[]
    id_banishment?: IntFilter<"banishment"> | number
    start_date?: DateTimeFilter<"banishment"> | Date | string
    end_date?: DateTimeFilter<"banishment"> | Date | string
    fk_banished_user?: IntNullableFilter<"banishment"> | number | null
    fk_banished_company?: IntNullableFilter<"banishment"> | number | null
    fk_admin?: IntFilter<"banishment"> | number
    user__banishment_fk_adminTouser_?: XOR<User_ScalarRelationFilter, user_WhereInput>
    company?: XOR<CompanyNullableScalarRelationFilter, companyWhereInput> | null
    user__banishment_fk_banished_userTouser_?: XOR<User_NullableScalarRelationFilter, user_WhereInput> | null
  }

  export type banishmentOrderByWithRelationInput = {
    id_banishment?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
    fk_banished_user?: SortOrderInput | SortOrder
    fk_banished_company?: SortOrderInput | SortOrder
    fk_admin?: SortOrder
    user__banishment_fk_adminTouser_?: user_OrderByWithRelationInput
    company?: companyOrderByWithRelationInput
    user__banishment_fk_banished_userTouser_?: user_OrderByWithRelationInput
  }

  export type banishmentWhereUniqueInput = Prisma.AtLeast<{
    id_banishment?: number
    AND?: banishmentWhereInput | banishmentWhereInput[]
    OR?: banishmentWhereInput[]
    NOT?: banishmentWhereInput | banishmentWhereInput[]
    start_date?: DateTimeFilter<"banishment"> | Date | string
    end_date?: DateTimeFilter<"banishment"> | Date | string
    fk_banished_user?: IntNullableFilter<"banishment"> | number | null
    fk_banished_company?: IntNullableFilter<"banishment"> | number | null
    fk_admin?: IntFilter<"banishment"> | number
    user__banishment_fk_adminTouser_?: XOR<User_ScalarRelationFilter, user_WhereInput>
    company?: XOR<CompanyNullableScalarRelationFilter, companyWhereInput> | null
    user__banishment_fk_banished_userTouser_?: XOR<User_NullableScalarRelationFilter, user_WhereInput> | null
  }, "id_banishment">

  export type banishmentOrderByWithAggregationInput = {
    id_banishment?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
    fk_banished_user?: SortOrderInput | SortOrder
    fk_banished_company?: SortOrderInput | SortOrder
    fk_admin?: SortOrder
    _count?: banishmentCountOrderByAggregateInput
    _avg?: banishmentAvgOrderByAggregateInput
    _max?: banishmentMaxOrderByAggregateInput
    _min?: banishmentMinOrderByAggregateInput
    _sum?: banishmentSumOrderByAggregateInput
  }

  export type banishmentScalarWhereWithAggregatesInput = {
    AND?: banishmentScalarWhereWithAggregatesInput | banishmentScalarWhereWithAggregatesInput[]
    OR?: banishmentScalarWhereWithAggregatesInput[]
    NOT?: banishmentScalarWhereWithAggregatesInput | banishmentScalarWhereWithAggregatesInput[]
    id_banishment?: IntWithAggregatesFilter<"banishment"> | number
    start_date?: DateTimeWithAggregatesFilter<"banishment"> | Date | string
    end_date?: DateTimeWithAggregatesFilter<"banishment"> | Date | string
    fk_banished_user?: IntNullableWithAggregatesFilter<"banishment"> | number | null
    fk_banished_company?: IntNullableWithAggregatesFilter<"banishment"> | number | null
    fk_admin?: IntWithAggregatesFilter<"banishment"> | number
  }

  export type companyWhereInput = {
    AND?: companyWhereInput | companyWhereInput[]
    OR?: companyWhereInput[]
    NOT?: companyWhereInput | companyWhereInput[]
    id_company?: IntFilter<"company"> | number
    name?: StringFilter<"company"> | string
    description?: StringFilter<"company"> | string
    website?: StringNullableFilter<"company"> | string | null
    created_at?: DateTimeFilter<"company"> | Date | string
    banishment?: BanishmentListRelationFilter
    job_offer?: Job_offerListRelationFilter
  }

  export type companyOrderByWithRelationInput = {
    id_company?: SortOrder
    name?: SortOrder
    description?: SortOrder
    website?: SortOrderInput | SortOrder
    created_at?: SortOrder
    banishment?: banishmentOrderByRelationAggregateInput
    job_offer?: job_offerOrderByRelationAggregateInput
  }

  export type companyWhereUniqueInput = Prisma.AtLeast<{
    id_company?: number
    AND?: companyWhereInput | companyWhereInput[]
    OR?: companyWhereInput[]
    NOT?: companyWhereInput | companyWhereInput[]
    name?: StringFilter<"company"> | string
    description?: StringFilter<"company"> | string
    website?: StringNullableFilter<"company"> | string | null
    created_at?: DateTimeFilter<"company"> | Date | string
    banishment?: BanishmentListRelationFilter
    job_offer?: Job_offerListRelationFilter
  }, "id_company">

  export type companyOrderByWithAggregationInput = {
    id_company?: SortOrder
    name?: SortOrder
    description?: SortOrder
    website?: SortOrderInput | SortOrder
    created_at?: SortOrder
    _count?: companyCountOrderByAggregateInput
    _avg?: companyAvgOrderByAggregateInput
    _max?: companyMaxOrderByAggregateInput
    _min?: companyMinOrderByAggregateInput
    _sum?: companySumOrderByAggregateInput
  }

  export type companyScalarWhereWithAggregatesInput = {
    AND?: companyScalarWhereWithAggregatesInput | companyScalarWhereWithAggregatesInput[]
    OR?: companyScalarWhereWithAggregatesInput[]
    NOT?: companyScalarWhereWithAggregatesInput | companyScalarWhereWithAggregatesInput[]
    id_company?: IntWithAggregatesFilter<"company"> | number
    name?: StringWithAggregatesFilter<"company"> | string
    description?: StringWithAggregatesFilter<"company"> | string
    website?: StringNullableWithAggregatesFilter<"company"> | string | null
    created_at?: DateTimeWithAggregatesFilter<"company"> | Date | string
  }

  export type job_offerWhereInput = {
    AND?: job_offerWhereInput | job_offerWhereInput[]
    OR?: job_offerWhereInput[]
    NOT?: job_offerWhereInput | job_offerWhereInput[]
    id_job_offer?: IntFilter<"job_offer"> | number
    title?: StringFilter<"job_offer"> | string
    description?: StringFilter<"job_offer"> | string
    location?: StringFilter<"job_offer"> | string
    contract_type?: StringFilter<"job_offer"> | string
    published_at?: DateTimeFilter<"job_offer"> | Date | string
    id_company?: IntFilter<"job_offer"> | number
    apply?: ApplyListRelationFilter
    company?: XOR<CompanyScalarRelationFilter, companyWhereInput>
  }

  export type job_offerOrderByWithRelationInput = {
    id_job_offer?: SortOrder
    title?: SortOrder
    description?: SortOrder
    location?: SortOrder
    contract_type?: SortOrder
    published_at?: SortOrder
    id_company?: SortOrder
    apply?: applyOrderByRelationAggregateInput
    company?: companyOrderByWithRelationInput
  }

  export type job_offerWhereUniqueInput = Prisma.AtLeast<{
    id_job_offer?: number
    AND?: job_offerWhereInput | job_offerWhereInput[]
    OR?: job_offerWhereInput[]
    NOT?: job_offerWhereInput | job_offerWhereInput[]
    title?: StringFilter<"job_offer"> | string
    description?: StringFilter<"job_offer"> | string
    location?: StringFilter<"job_offer"> | string
    contract_type?: StringFilter<"job_offer"> | string
    published_at?: DateTimeFilter<"job_offer"> | Date | string
    id_company?: IntFilter<"job_offer"> | number
    apply?: ApplyListRelationFilter
    company?: XOR<CompanyScalarRelationFilter, companyWhereInput>
  }, "id_job_offer">

  export type job_offerOrderByWithAggregationInput = {
    id_job_offer?: SortOrder
    title?: SortOrder
    description?: SortOrder
    location?: SortOrder
    contract_type?: SortOrder
    published_at?: SortOrder
    id_company?: SortOrder
    _count?: job_offerCountOrderByAggregateInput
    _avg?: job_offerAvgOrderByAggregateInput
    _max?: job_offerMaxOrderByAggregateInput
    _min?: job_offerMinOrderByAggregateInput
    _sum?: job_offerSumOrderByAggregateInput
  }

  export type job_offerScalarWhereWithAggregatesInput = {
    AND?: job_offerScalarWhereWithAggregatesInput | job_offerScalarWhereWithAggregatesInput[]
    OR?: job_offerScalarWhereWithAggregatesInput[]
    NOT?: job_offerScalarWhereWithAggregatesInput | job_offerScalarWhereWithAggregatesInput[]
    id_job_offer?: IntWithAggregatesFilter<"job_offer"> | number
    title?: StringWithAggregatesFilter<"job_offer"> | string
    description?: StringWithAggregatesFilter<"job_offer"> | string
    location?: StringWithAggregatesFilter<"job_offer"> | string
    contract_type?: StringWithAggregatesFilter<"job_offer"> | string
    published_at?: DateTimeWithAggregatesFilter<"job_offer"> | Date | string
    id_company?: IntWithAggregatesFilter<"job_offer"> | number
  }

  export type role_userWhereInput = {
    AND?: role_userWhereInput | role_userWhereInput[]
    OR?: role_userWhereInput[]
    NOT?: role_userWhereInput | role_userWhereInput[]
    id_role_user?: IntFilter<"role_user"> | number
    role_user?: StringFilter<"role_user"> | string
    user_?: User_ListRelationFilter
  }

  export type role_userOrderByWithRelationInput = {
    id_role_user?: SortOrder
    role_user?: SortOrder
    user_?: user_OrderByRelationAggregateInput
  }

  export type role_userWhereUniqueInput = Prisma.AtLeast<{
    id_role_user?: number
    role_user?: string
    AND?: role_userWhereInput | role_userWhereInput[]
    OR?: role_userWhereInput[]
    NOT?: role_userWhereInput | role_userWhereInput[]
    user_?: User_ListRelationFilter
  }, "id_role_user" | "role_user">

  export type role_userOrderByWithAggregationInput = {
    id_role_user?: SortOrder
    role_user?: SortOrder
    _count?: role_userCountOrderByAggregateInput
    _avg?: role_userAvgOrderByAggregateInput
    _max?: role_userMaxOrderByAggregateInput
    _min?: role_userMinOrderByAggregateInput
    _sum?: role_userSumOrderByAggregateInput
  }

  export type role_userScalarWhereWithAggregatesInput = {
    AND?: role_userScalarWhereWithAggregatesInput | role_userScalarWhereWithAggregatesInput[]
    OR?: role_userScalarWhereWithAggregatesInput[]
    NOT?: role_userScalarWhereWithAggregatesInput | role_userScalarWhereWithAggregatesInput[]
    id_role_user?: IntWithAggregatesFilter<"role_user"> | number
    role_user?: StringWithAggregatesFilter<"role_user"> | string
  }

  export type user_WhereInput = {
    AND?: user_WhereInput | user_WhereInput[]
    OR?: user_WhereInput[]
    NOT?: user_WhereInput | user_WhereInput[]
    id_user?: IntFilter<"user_"> | number
    firstname?: StringFilter<"user_"> | string
    lastname?: StringFilter<"user_"> | string
    email?: StringFilter<"user_"> | string
    password?: StringFilter<"user_"> | string
    created_at?: DateTimeFilter<"user_"> | Date | string
    gender?: StringNullableFilter<"user_"> | string | null
    id_role_user?: IntFilter<"user_"> | number
    apply?: ApplyListRelationFilter
    banishment_banishment_fk_adminTouser_?: BanishmentListRelationFilter
    banishment_banishment_fk_banished_userTouser_?: BanishmentListRelationFilter
    role_user?: XOR<Role_userScalarRelationFilter, role_userWhereInput>
  }

  export type user_OrderByWithRelationInput = {
    id_user?: SortOrder
    firstname?: SortOrder
    lastname?: SortOrder
    email?: SortOrder
    password?: SortOrder
    created_at?: SortOrder
    gender?: SortOrderInput | SortOrder
    id_role_user?: SortOrder
    apply?: applyOrderByRelationAggregateInput
    banishment_banishment_fk_adminTouser_?: banishmentOrderByRelationAggregateInput
    banishment_banishment_fk_banished_userTouser_?: banishmentOrderByRelationAggregateInput
    role_user?: role_userOrderByWithRelationInput
  }

  export type user_WhereUniqueInput = Prisma.AtLeast<{
    id_user?: number
    email?: string
    AND?: user_WhereInput | user_WhereInput[]
    OR?: user_WhereInput[]
    NOT?: user_WhereInput | user_WhereInput[]
    firstname?: StringFilter<"user_"> | string
    lastname?: StringFilter<"user_"> | string
    password?: StringFilter<"user_"> | string
    created_at?: DateTimeFilter<"user_"> | Date | string
    gender?: StringNullableFilter<"user_"> | string | null
    id_role_user?: IntFilter<"user_"> | number
    apply?: ApplyListRelationFilter
    banishment_banishment_fk_adminTouser_?: BanishmentListRelationFilter
    banishment_banishment_fk_banished_userTouser_?: BanishmentListRelationFilter
    role_user?: XOR<Role_userScalarRelationFilter, role_userWhereInput>
  }, "id_user" | "email">

  export type user_OrderByWithAggregationInput = {
    id_user?: SortOrder
    firstname?: SortOrder
    lastname?: SortOrder
    email?: SortOrder
    password?: SortOrder
    created_at?: SortOrder
    gender?: SortOrderInput | SortOrder
    id_role_user?: SortOrder
    _count?: user_CountOrderByAggregateInput
    _avg?: user_AvgOrderByAggregateInput
    _max?: user_MaxOrderByAggregateInput
    _min?: user_MinOrderByAggregateInput
    _sum?: user_SumOrderByAggregateInput
  }

  export type user_ScalarWhereWithAggregatesInput = {
    AND?: user_ScalarWhereWithAggregatesInput | user_ScalarWhereWithAggregatesInput[]
    OR?: user_ScalarWhereWithAggregatesInput[]
    NOT?: user_ScalarWhereWithAggregatesInput | user_ScalarWhereWithAggregatesInput[]
    id_user?: IntWithAggregatesFilter<"user_"> | number
    firstname?: StringWithAggregatesFilter<"user_"> | string
    lastname?: StringWithAggregatesFilter<"user_"> | string
    email?: StringWithAggregatesFilter<"user_"> | string
    password?: StringWithAggregatesFilter<"user_"> | string
    created_at?: DateTimeWithAggregatesFilter<"user_"> | Date | string
    gender?: StringNullableWithAggregatesFilter<"user_"> | string | null
    id_role_user?: IntWithAggregatesFilter<"user_"> | number
  }

  export type applyCreateInput = {
    application_date: Date | string
    status: string
    job_offer: job_offerCreateNestedOneWithoutApplyInput
    user_: user_CreateNestedOneWithoutApplyInput
  }

  export type applyUncheckedCreateInput = {
    id_user: number
    id_job_offer: number
    application_date: Date | string
    status: string
  }

  export type applyUpdateInput = {
    application_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    job_offer?: job_offerUpdateOneRequiredWithoutApplyNestedInput
    user_?: user_UpdateOneRequiredWithoutApplyNestedInput
  }

  export type applyUncheckedUpdateInput = {
    id_user?: IntFieldUpdateOperationsInput | number
    id_job_offer?: IntFieldUpdateOperationsInput | number
    application_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type applyCreateManyInput = {
    id_user: number
    id_job_offer: number
    application_date: Date | string
    status: string
  }

  export type applyUpdateManyMutationInput = {
    application_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type applyUncheckedUpdateManyInput = {
    id_user?: IntFieldUpdateOperationsInput | number
    id_job_offer?: IntFieldUpdateOperationsInput | number
    application_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type banishmentCreateInput = {
    start_date: Date | string
    end_date: Date | string
    user__banishment_fk_adminTouser_: user_CreateNestedOneWithoutBanishment_banishment_fk_adminTouser_Input
    company?: companyCreateNestedOneWithoutBanishmentInput
    user__banishment_fk_banished_userTouser_?: user_CreateNestedOneWithoutBanishment_banishment_fk_banished_userTouser_Input
  }

  export type banishmentUncheckedCreateInput = {
    id_banishment?: number
    start_date: Date | string
    end_date: Date | string
    fk_banished_user?: number | null
    fk_banished_company?: number | null
    fk_admin: number
  }

  export type banishmentUpdateInput = {
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    user__banishment_fk_adminTouser_?: user_UpdateOneRequiredWithoutBanishment_banishment_fk_adminTouser_NestedInput
    company?: companyUpdateOneWithoutBanishmentNestedInput
    user__banishment_fk_banished_userTouser_?: user_UpdateOneWithoutBanishment_banishment_fk_banished_userTouser_NestedInput
  }

  export type banishmentUncheckedUpdateInput = {
    id_banishment?: IntFieldUpdateOperationsInput | number
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    fk_banished_user?: NullableIntFieldUpdateOperationsInput | number | null
    fk_banished_company?: NullableIntFieldUpdateOperationsInput | number | null
    fk_admin?: IntFieldUpdateOperationsInput | number
  }

  export type banishmentCreateManyInput = {
    id_banishment?: number
    start_date: Date | string
    end_date: Date | string
    fk_banished_user?: number | null
    fk_banished_company?: number | null
    fk_admin: number
  }

  export type banishmentUpdateManyMutationInput = {
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type banishmentUncheckedUpdateManyInput = {
    id_banishment?: IntFieldUpdateOperationsInput | number
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    fk_banished_user?: NullableIntFieldUpdateOperationsInput | number | null
    fk_banished_company?: NullableIntFieldUpdateOperationsInput | number | null
    fk_admin?: IntFieldUpdateOperationsInput | number
  }

  export type companyCreateInput = {
    name: string
    description: string
    website?: string | null
    created_at: Date | string
    banishment?: banishmentCreateNestedManyWithoutCompanyInput
    job_offer?: job_offerCreateNestedManyWithoutCompanyInput
  }

  export type companyUncheckedCreateInput = {
    id_company?: number
    name: string
    description: string
    website?: string | null
    created_at: Date | string
    banishment?: banishmentUncheckedCreateNestedManyWithoutCompanyInput
    job_offer?: job_offerUncheckedCreateNestedManyWithoutCompanyInput
  }

  export type companyUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    banishment?: banishmentUpdateManyWithoutCompanyNestedInput
    job_offer?: job_offerUpdateManyWithoutCompanyNestedInput
  }

  export type companyUncheckedUpdateInput = {
    id_company?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    banishment?: banishmentUncheckedUpdateManyWithoutCompanyNestedInput
    job_offer?: job_offerUncheckedUpdateManyWithoutCompanyNestedInput
  }

  export type companyCreateManyInput = {
    id_company?: number
    name: string
    description: string
    website?: string | null
    created_at: Date | string
  }

  export type companyUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type companyUncheckedUpdateManyInput = {
    id_company?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type job_offerCreateInput = {
    title: string
    description: string
    location: string
    contract_type: string
    published_at: Date | string
    apply?: applyCreateNestedManyWithoutJob_offerInput
    company: companyCreateNestedOneWithoutJob_offerInput
  }

  export type job_offerUncheckedCreateInput = {
    id_job_offer?: number
    title: string
    description: string
    location: string
    contract_type: string
    published_at: Date | string
    id_company: number
    apply?: applyUncheckedCreateNestedManyWithoutJob_offerInput
  }

  export type job_offerUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    contract_type?: StringFieldUpdateOperationsInput | string
    published_at?: DateTimeFieldUpdateOperationsInput | Date | string
    apply?: applyUpdateManyWithoutJob_offerNestedInput
    company?: companyUpdateOneRequiredWithoutJob_offerNestedInput
  }

  export type job_offerUncheckedUpdateInput = {
    id_job_offer?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    contract_type?: StringFieldUpdateOperationsInput | string
    published_at?: DateTimeFieldUpdateOperationsInput | Date | string
    id_company?: IntFieldUpdateOperationsInput | number
    apply?: applyUncheckedUpdateManyWithoutJob_offerNestedInput
  }

  export type job_offerCreateManyInput = {
    id_job_offer?: number
    title: string
    description: string
    location: string
    contract_type: string
    published_at: Date | string
    id_company: number
  }

  export type job_offerUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    contract_type?: StringFieldUpdateOperationsInput | string
    published_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type job_offerUncheckedUpdateManyInput = {
    id_job_offer?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    contract_type?: StringFieldUpdateOperationsInput | string
    published_at?: DateTimeFieldUpdateOperationsInput | Date | string
    id_company?: IntFieldUpdateOperationsInput | number
  }

  export type role_userCreateInput = {
    role_user: string
    user_?: user_CreateNestedManyWithoutRole_userInput
  }

  export type role_userUncheckedCreateInput = {
    id_role_user?: number
    role_user: string
    user_?: user_UncheckedCreateNestedManyWithoutRole_userInput
  }

  export type role_userUpdateInput = {
    role_user?: StringFieldUpdateOperationsInput | string
    user_?: user_UpdateManyWithoutRole_userNestedInput
  }

  export type role_userUncheckedUpdateInput = {
    id_role_user?: IntFieldUpdateOperationsInput | number
    role_user?: StringFieldUpdateOperationsInput | string
    user_?: user_UncheckedUpdateManyWithoutRole_userNestedInput
  }

  export type role_userCreateManyInput = {
    id_role_user?: number
    role_user: string
  }

  export type role_userUpdateManyMutationInput = {
    role_user?: StringFieldUpdateOperationsInput | string
  }

  export type role_userUncheckedUpdateManyInput = {
    id_role_user?: IntFieldUpdateOperationsInput | number
    role_user?: StringFieldUpdateOperationsInput | string
  }

  export type user_CreateInput = {
    firstname: string
    lastname: string
    email: string
    password: string
    created_at: Date | string
    gender?: string | null
    apply?: applyCreateNestedManyWithoutUser_Input
    banishment_banishment_fk_adminTouser_?: banishmentCreateNestedManyWithoutUser__banishment_fk_adminTouser_Input
    banishment_banishment_fk_banished_userTouser_?: banishmentCreateNestedManyWithoutUser__banishment_fk_banished_userTouser_Input
    role_user: role_userCreateNestedOneWithoutUser_Input
  }

  export type user_UncheckedCreateInput = {
    id_user?: number
    firstname: string
    lastname: string
    email: string
    password: string
    created_at: Date | string
    gender?: string | null
    id_role_user: number
    apply?: applyUncheckedCreateNestedManyWithoutUser_Input
    banishment_banishment_fk_adminTouser_?: banishmentUncheckedCreateNestedManyWithoutUser__banishment_fk_adminTouser_Input
    banishment_banishment_fk_banished_userTouser_?: banishmentUncheckedCreateNestedManyWithoutUser__banishment_fk_banished_userTouser_Input
  }

  export type user_UpdateInput = {
    firstname?: StringFieldUpdateOperationsInput | string
    lastname?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    apply?: applyUpdateManyWithoutUser_NestedInput
    banishment_banishment_fk_adminTouser_?: banishmentUpdateManyWithoutUser__banishment_fk_adminTouser_NestedInput
    banishment_banishment_fk_banished_userTouser_?: banishmentUpdateManyWithoutUser__banishment_fk_banished_userTouser_NestedInput
    role_user?: role_userUpdateOneRequiredWithoutUser_NestedInput
  }

  export type user_UncheckedUpdateInput = {
    id_user?: IntFieldUpdateOperationsInput | number
    firstname?: StringFieldUpdateOperationsInput | string
    lastname?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    id_role_user?: IntFieldUpdateOperationsInput | number
    apply?: applyUncheckedUpdateManyWithoutUser_NestedInput
    banishment_banishment_fk_adminTouser_?: banishmentUncheckedUpdateManyWithoutUser__banishment_fk_adminTouser_NestedInput
    banishment_banishment_fk_banished_userTouser_?: banishmentUncheckedUpdateManyWithoutUser__banishment_fk_banished_userTouser_NestedInput
  }

  export type user_CreateManyInput = {
    id_user?: number
    firstname: string
    lastname: string
    email: string
    password: string
    created_at: Date | string
    gender?: string | null
    id_role_user: number
  }

  export type user_UpdateManyMutationInput = {
    firstname?: StringFieldUpdateOperationsInput | string
    lastname?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    gender?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type user_UncheckedUpdateManyInput = {
    id_user?: IntFieldUpdateOperationsInput | number
    firstname?: StringFieldUpdateOperationsInput | string
    lastname?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    id_role_user?: IntFieldUpdateOperationsInput | number
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type Job_offerScalarRelationFilter = {
    is?: job_offerWhereInput
    isNot?: job_offerWhereInput
  }

  export type User_ScalarRelationFilter = {
    is?: user_WhereInput
    isNot?: user_WhereInput
  }

  export type applyId_userId_job_offerCompoundUniqueInput = {
    id_user: number
    id_job_offer: number
  }

  export type applyCountOrderByAggregateInput = {
    id_user?: SortOrder
    id_job_offer?: SortOrder
    application_date?: SortOrder
    status?: SortOrder
  }

  export type applyAvgOrderByAggregateInput = {
    id_user?: SortOrder
    id_job_offer?: SortOrder
  }

  export type applyMaxOrderByAggregateInput = {
    id_user?: SortOrder
    id_job_offer?: SortOrder
    application_date?: SortOrder
    status?: SortOrder
  }

  export type applyMinOrderByAggregateInput = {
    id_user?: SortOrder
    id_job_offer?: SortOrder
    application_date?: SortOrder
    status?: SortOrder
  }

  export type applySumOrderByAggregateInput = {
    id_user?: SortOrder
    id_job_offer?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type CompanyNullableScalarRelationFilter = {
    is?: companyWhereInput | null
    isNot?: companyWhereInput | null
  }

  export type User_NullableScalarRelationFilter = {
    is?: user_WhereInput | null
    isNot?: user_WhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type banishmentCountOrderByAggregateInput = {
    id_banishment?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
    fk_banished_user?: SortOrder
    fk_banished_company?: SortOrder
    fk_admin?: SortOrder
  }

  export type banishmentAvgOrderByAggregateInput = {
    id_banishment?: SortOrder
    fk_banished_user?: SortOrder
    fk_banished_company?: SortOrder
    fk_admin?: SortOrder
  }

  export type banishmentMaxOrderByAggregateInput = {
    id_banishment?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
    fk_banished_user?: SortOrder
    fk_banished_company?: SortOrder
    fk_admin?: SortOrder
  }

  export type banishmentMinOrderByAggregateInput = {
    id_banishment?: SortOrder
    start_date?: SortOrder
    end_date?: SortOrder
    fk_banished_user?: SortOrder
    fk_banished_company?: SortOrder
    fk_admin?: SortOrder
  }

  export type banishmentSumOrderByAggregateInput = {
    id_banishment?: SortOrder
    fk_banished_user?: SortOrder
    fk_banished_company?: SortOrder
    fk_admin?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type BanishmentListRelationFilter = {
    every?: banishmentWhereInput
    some?: banishmentWhereInput
    none?: banishmentWhereInput
  }

  export type Job_offerListRelationFilter = {
    every?: job_offerWhereInput
    some?: job_offerWhereInput
    none?: job_offerWhereInput
  }

  export type banishmentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type job_offerOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type companyCountOrderByAggregateInput = {
    id_company?: SortOrder
    name?: SortOrder
    description?: SortOrder
    website?: SortOrder
    created_at?: SortOrder
  }

  export type companyAvgOrderByAggregateInput = {
    id_company?: SortOrder
  }

  export type companyMaxOrderByAggregateInput = {
    id_company?: SortOrder
    name?: SortOrder
    description?: SortOrder
    website?: SortOrder
    created_at?: SortOrder
  }

  export type companyMinOrderByAggregateInput = {
    id_company?: SortOrder
    name?: SortOrder
    description?: SortOrder
    website?: SortOrder
    created_at?: SortOrder
  }

  export type companySumOrderByAggregateInput = {
    id_company?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type ApplyListRelationFilter = {
    every?: applyWhereInput
    some?: applyWhereInput
    none?: applyWhereInput
  }

  export type CompanyScalarRelationFilter = {
    is?: companyWhereInput
    isNot?: companyWhereInput
  }

  export type applyOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type job_offerCountOrderByAggregateInput = {
    id_job_offer?: SortOrder
    title?: SortOrder
    description?: SortOrder
    location?: SortOrder
    contract_type?: SortOrder
    published_at?: SortOrder
    id_company?: SortOrder
  }

  export type job_offerAvgOrderByAggregateInput = {
    id_job_offer?: SortOrder
    id_company?: SortOrder
  }

  export type job_offerMaxOrderByAggregateInput = {
    id_job_offer?: SortOrder
    title?: SortOrder
    description?: SortOrder
    location?: SortOrder
    contract_type?: SortOrder
    published_at?: SortOrder
    id_company?: SortOrder
  }

  export type job_offerMinOrderByAggregateInput = {
    id_job_offer?: SortOrder
    title?: SortOrder
    description?: SortOrder
    location?: SortOrder
    contract_type?: SortOrder
    published_at?: SortOrder
    id_company?: SortOrder
  }

  export type job_offerSumOrderByAggregateInput = {
    id_job_offer?: SortOrder
    id_company?: SortOrder
  }

  export type User_ListRelationFilter = {
    every?: user_WhereInput
    some?: user_WhereInput
    none?: user_WhereInput
  }

  export type user_OrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type role_userCountOrderByAggregateInput = {
    id_role_user?: SortOrder
    role_user?: SortOrder
  }

  export type role_userAvgOrderByAggregateInput = {
    id_role_user?: SortOrder
  }

  export type role_userMaxOrderByAggregateInput = {
    id_role_user?: SortOrder
    role_user?: SortOrder
  }

  export type role_userMinOrderByAggregateInput = {
    id_role_user?: SortOrder
    role_user?: SortOrder
  }

  export type role_userSumOrderByAggregateInput = {
    id_role_user?: SortOrder
  }

  export type Role_userScalarRelationFilter = {
    is?: role_userWhereInput
    isNot?: role_userWhereInput
  }

  export type user_CountOrderByAggregateInput = {
    id_user?: SortOrder
    firstname?: SortOrder
    lastname?: SortOrder
    email?: SortOrder
    password?: SortOrder
    created_at?: SortOrder
    gender?: SortOrder
    id_role_user?: SortOrder
  }

  export type user_AvgOrderByAggregateInput = {
    id_user?: SortOrder
    id_role_user?: SortOrder
  }

  export type user_MaxOrderByAggregateInput = {
    id_user?: SortOrder
    firstname?: SortOrder
    lastname?: SortOrder
    email?: SortOrder
    password?: SortOrder
    created_at?: SortOrder
    gender?: SortOrder
    id_role_user?: SortOrder
  }

  export type user_MinOrderByAggregateInput = {
    id_user?: SortOrder
    firstname?: SortOrder
    lastname?: SortOrder
    email?: SortOrder
    password?: SortOrder
    created_at?: SortOrder
    gender?: SortOrder
    id_role_user?: SortOrder
  }

  export type user_SumOrderByAggregateInput = {
    id_user?: SortOrder
    id_role_user?: SortOrder
  }

  export type job_offerCreateNestedOneWithoutApplyInput = {
    create?: XOR<job_offerCreateWithoutApplyInput, job_offerUncheckedCreateWithoutApplyInput>
    connectOrCreate?: job_offerCreateOrConnectWithoutApplyInput
    connect?: job_offerWhereUniqueInput
  }

  export type user_CreateNestedOneWithoutApplyInput = {
    create?: XOR<user_CreateWithoutApplyInput, user_UncheckedCreateWithoutApplyInput>
    connectOrCreate?: user_CreateOrConnectWithoutApplyInput
    connect?: user_WhereUniqueInput
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type job_offerUpdateOneRequiredWithoutApplyNestedInput = {
    create?: XOR<job_offerCreateWithoutApplyInput, job_offerUncheckedCreateWithoutApplyInput>
    connectOrCreate?: job_offerCreateOrConnectWithoutApplyInput
    upsert?: job_offerUpsertWithoutApplyInput
    connect?: job_offerWhereUniqueInput
    update?: XOR<XOR<job_offerUpdateToOneWithWhereWithoutApplyInput, job_offerUpdateWithoutApplyInput>, job_offerUncheckedUpdateWithoutApplyInput>
  }

  export type user_UpdateOneRequiredWithoutApplyNestedInput = {
    create?: XOR<user_CreateWithoutApplyInput, user_UncheckedCreateWithoutApplyInput>
    connectOrCreate?: user_CreateOrConnectWithoutApplyInput
    upsert?: user_UpsertWithoutApplyInput
    connect?: user_WhereUniqueInput
    update?: XOR<XOR<user_UpdateToOneWithWhereWithoutApplyInput, user_UpdateWithoutApplyInput>, user_UncheckedUpdateWithoutApplyInput>
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type user_CreateNestedOneWithoutBanishment_banishment_fk_adminTouser_Input = {
    create?: XOR<user_CreateWithoutBanishment_banishment_fk_adminTouser_Input, user_UncheckedCreateWithoutBanishment_banishment_fk_adminTouser_Input>
    connectOrCreate?: user_CreateOrConnectWithoutBanishment_banishment_fk_adminTouser_Input
    connect?: user_WhereUniqueInput
  }

  export type companyCreateNestedOneWithoutBanishmentInput = {
    create?: XOR<companyCreateWithoutBanishmentInput, companyUncheckedCreateWithoutBanishmentInput>
    connectOrCreate?: companyCreateOrConnectWithoutBanishmentInput
    connect?: companyWhereUniqueInput
  }

  export type user_CreateNestedOneWithoutBanishment_banishment_fk_banished_userTouser_Input = {
    create?: XOR<user_CreateWithoutBanishment_banishment_fk_banished_userTouser_Input, user_UncheckedCreateWithoutBanishment_banishment_fk_banished_userTouser_Input>
    connectOrCreate?: user_CreateOrConnectWithoutBanishment_banishment_fk_banished_userTouser_Input
    connect?: user_WhereUniqueInput
  }

  export type user_UpdateOneRequiredWithoutBanishment_banishment_fk_adminTouser_NestedInput = {
    create?: XOR<user_CreateWithoutBanishment_banishment_fk_adminTouser_Input, user_UncheckedCreateWithoutBanishment_banishment_fk_adminTouser_Input>
    connectOrCreate?: user_CreateOrConnectWithoutBanishment_banishment_fk_adminTouser_Input
    upsert?: user_UpsertWithoutBanishment_banishment_fk_adminTouser_Input
    connect?: user_WhereUniqueInput
    update?: XOR<XOR<user_UpdateToOneWithWhereWithoutBanishment_banishment_fk_adminTouser_Input, user_UpdateWithoutBanishment_banishment_fk_adminTouser_Input>, user_UncheckedUpdateWithoutBanishment_banishment_fk_adminTouser_Input>
  }

  export type companyUpdateOneWithoutBanishmentNestedInput = {
    create?: XOR<companyCreateWithoutBanishmentInput, companyUncheckedCreateWithoutBanishmentInput>
    connectOrCreate?: companyCreateOrConnectWithoutBanishmentInput
    upsert?: companyUpsertWithoutBanishmentInput
    disconnect?: companyWhereInput | boolean
    delete?: companyWhereInput | boolean
    connect?: companyWhereUniqueInput
    update?: XOR<XOR<companyUpdateToOneWithWhereWithoutBanishmentInput, companyUpdateWithoutBanishmentInput>, companyUncheckedUpdateWithoutBanishmentInput>
  }

  export type user_UpdateOneWithoutBanishment_banishment_fk_banished_userTouser_NestedInput = {
    create?: XOR<user_CreateWithoutBanishment_banishment_fk_banished_userTouser_Input, user_UncheckedCreateWithoutBanishment_banishment_fk_banished_userTouser_Input>
    connectOrCreate?: user_CreateOrConnectWithoutBanishment_banishment_fk_banished_userTouser_Input
    upsert?: user_UpsertWithoutBanishment_banishment_fk_banished_userTouser_Input
    disconnect?: user_WhereInput | boolean
    delete?: user_WhereInput | boolean
    connect?: user_WhereUniqueInput
    update?: XOR<XOR<user_UpdateToOneWithWhereWithoutBanishment_banishment_fk_banished_userTouser_Input, user_UpdateWithoutBanishment_banishment_fk_banished_userTouser_Input>, user_UncheckedUpdateWithoutBanishment_banishment_fk_banished_userTouser_Input>
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type banishmentCreateNestedManyWithoutCompanyInput = {
    create?: XOR<banishmentCreateWithoutCompanyInput, banishmentUncheckedCreateWithoutCompanyInput> | banishmentCreateWithoutCompanyInput[] | banishmentUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: banishmentCreateOrConnectWithoutCompanyInput | banishmentCreateOrConnectWithoutCompanyInput[]
    createMany?: banishmentCreateManyCompanyInputEnvelope
    connect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
  }

  export type job_offerCreateNestedManyWithoutCompanyInput = {
    create?: XOR<job_offerCreateWithoutCompanyInput, job_offerUncheckedCreateWithoutCompanyInput> | job_offerCreateWithoutCompanyInput[] | job_offerUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: job_offerCreateOrConnectWithoutCompanyInput | job_offerCreateOrConnectWithoutCompanyInput[]
    createMany?: job_offerCreateManyCompanyInputEnvelope
    connect?: job_offerWhereUniqueInput | job_offerWhereUniqueInput[]
  }

  export type banishmentUncheckedCreateNestedManyWithoutCompanyInput = {
    create?: XOR<banishmentCreateWithoutCompanyInput, banishmentUncheckedCreateWithoutCompanyInput> | banishmentCreateWithoutCompanyInput[] | banishmentUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: banishmentCreateOrConnectWithoutCompanyInput | banishmentCreateOrConnectWithoutCompanyInput[]
    createMany?: banishmentCreateManyCompanyInputEnvelope
    connect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
  }

  export type job_offerUncheckedCreateNestedManyWithoutCompanyInput = {
    create?: XOR<job_offerCreateWithoutCompanyInput, job_offerUncheckedCreateWithoutCompanyInput> | job_offerCreateWithoutCompanyInput[] | job_offerUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: job_offerCreateOrConnectWithoutCompanyInput | job_offerCreateOrConnectWithoutCompanyInput[]
    createMany?: job_offerCreateManyCompanyInputEnvelope
    connect?: job_offerWhereUniqueInput | job_offerWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type banishmentUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<banishmentCreateWithoutCompanyInput, banishmentUncheckedCreateWithoutCompanyInput> | banishmentCreateWithoutCompanyInput[] | banishmentUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: banishmentCreateOrConnectWithoutCompanyInput | banishmentCreateOrConnectWithoutCompanyInput[]
    upsert?: banishmentUpsertWithWhereUniqueWithoutCompanyInput | banishmentUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: banishmentCreateManyCompanyInputEnvelope
    set?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    disconnect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    delete?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    connect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    update?: banishmentUpdateWithWhereUniqueWithoutCompanyInput | banishmentUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: banishmentUpdateManyWithWhereWithoutCompanyInput | banishmentUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: banishmentScalarWhereInput | banishmentScalarWhereInput[]
  }

  export type job_offerUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<job_offerCreateWithoutCompanyInput, job_offerUncheckedCreateWithoutCompanyInput> | job_offerCreateWithoutCompanyInput[] | job_offerUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: job_offerCreateOrConnectWithoutCompanyInput | job_offerCreateOrConnectWithoutCompanyInput[]
    upsert?: job_offerUpsertWithWhereUniqueWithoutCompanyInput | job_offerUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: job_offerCreateManyCompanyInputEnvelope
    set?: job_offerWhereUniqueInput | job_offerWhereUniqueInput[]
    disconnect?: job_offerWhereUniqueInput | job_offerWhereUniqueInput[]
    delete?: job_offerWhereUniqueInput | job_offerWhereUniqueInput[]
    connect?: job_offerWhereUniqueInput | job_offerWhereUniqueInput[]
    update?: job_offerUpdateWithWhereUniqueWithoutCompanyInput | job_offerUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: job_offerUpdateManyWithWhereWithoutCompanyInput | job_offerUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: job_offerScalarWhereInput | job_offerScalarWhereInput[]
  }

  export type banishmentUncheckedUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<banishmentCreateWithoutCompanyInput, banishmentUncheckedCreateWithoutCompanyInput> | banishmentCreateWithoutCompanyInput[] | banishmentUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: banishmentCreateOrConnectWithoutCompanyInput | banishmentCreateOrConnectWithoutCompanyInput[]
    upsert?: banishmentUpsertWithWhereUniqueWithoutCompanyInput | banishmentUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: banishmentCreateManyCompanyInputEnvelope
    set?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    disconnect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    delete?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    connect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    update?: banishmentUpdateWithWhereUniqueWithoutCompanyInput | banishmentUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: banishmentUpdateManyWithWhereWithoutCompanyInput | banishmentUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: banishmentScalarWhereInput | banishmentScalarWhereInput[]
  }

  export type job_offerUncheckedUpdateManyWithoutCompanyNestedInput = {
    create?: XOR<job_offerCreateWithoutCompanyInput, job_offerUncheckedCreateWithoutCompanyInput> | job_offerCreateWithoutCompanyInput[] | job_offerUncheckedCreateWithoutCompanyInput[]
    connectOrCreate?: job_offerCreateOrConnectWithoutCompanyInput | job_offerCreateOrConnectWithoutCompanyInput[]
    upsert?: job_offerUpsertWithWhereUniqueWithoutCompanyInput | job_offerUpsertWithWhereUniqueWithoutCompanyInput[]
    createMany?: job_offerCreateManyCompanyInputEnvelope
    set?: job_offerWhereUniqueInput | job_offerWhereUniqueInput[]
    disconnect?: job_offerWhereUniqueInput | job_offerWhereUniqueInput[]
    delete?: job_offerWhereUniqueInput | job_offerWhereUniqueInput[]
    connect?: job_offerWhereUniqueInput | job_offerWhereUniqueInput[]
    update?: job_offerUpdateWithWhereUniqueWithoutCompanyInput | job_offerUpdateWithWhereUniqueWithoutCompanyInput[]
    updateMany?: job_offerUpdateManyWithWhereWithoutCompanyInput | job_offerUpdateManyWithWhereWithoutCompanyInput[]
    deleteMany?: job_offerScalarWhereInput | job_offerScalarWhereInput[]
  }

  export type applyCreateNestedManyWithoutJob_offerInput = {
    create?: XOR<applyCreateWithoutJob_offerInput, applyUncheckedCreateWithoutJob_offerInput> | applyCreateWithoutJob_offerInput[] | applyUncheckedCreateWithoutJob_offerInput[]
    connectOrCreate?: applyCreateOrConnectWithoutJob_offerInput | applyCreateOrConnectWithoutJob_offerInput[]
    createMany?: applyCreateManyJob_offerInputEnvelope
    connect?: applyWhereUniqueInput | applyWhereUniqueInput[]
  }

  export type companyCreateNestedOneWithoutJob_offerInput = {
    create?: XOR<companyCreateWithoutJob_offerInput, companyUncheckedCreateWithoutJob_offerInput>
    connectOrCreate?: companyCreateOrConnectWithoutJob_offerInput
    connect?: companyWhereUniqueInput
  }

  export type applyUncheckedCreateNestedManyWithoutJob_offerInput = {
    create?: XOR<applyCreateWithoutJob_offerInput, applyUncheckedCreateWithoutJob_offerInput> | applyCreateWithoutJob_offerInput[] | applyUncheckedCreateWithoutJob_offerInput[]
    connectOrCreate?: applyCreateOrConnectWithoutJob_offerInput | applyCreateOrConnectWithoutJob_offerInput[]
    createMany?: applyCreateManyJob_offerInputEnvelope
    connect?: applyWhereUniqueInput | applyWhereUniqueInput[]
  }

  export type applyUpdateManyWithoutJob_offerNestedInput = {
    create?: XOR<applyCreateWithoutJob_offerInput, applyUncheckedCreateWithoutJob_offerInput> | applyCreateWithoutJob_offerInput[] | applyUncheckedCreateWithoutJob_offerInput[]
    connectOrCreate?: applyCreateOrConnectWithoutJob_offerInput | applyCreateOrConnectWithoutJob_offerInput[]
    upsert?: applyUpsertWithWhereUniqueWithoutJob_offerInput | applyUpsertWithWhereUniqueWithoutJob_offerInput[]
    createMany?: applyCreateManyJob_offerInputEnvelope
    set?: applyWhereUniqueInput | applyWhereUniqueInput[]
    disconnect?: applyWhereUniqueInput | applyWhereUniqueInput[]
    delete?: applyWhereUniqueInput | applyWhereUniqueInput[]
    connect?: applyWhereUniqueInput | applyWhereUniqueInput[]
    update?: applyUpdateWithWhereUniqueWithoutJob_offerInput | applyUpdateWithWhereUniqueWithoutJob_offerInput[]
    updateMany?: applyUpdateManyWithWhereWithoutJob_offerInput | applyUpdateManyWithWhereWithoutJob_offerInput[]
    deleteMany?: applyScalarWhereInput | applyScalarWhereInput[]
  }

  export type companyUpdateOneRequiredWithoutJob_offerNestedInput = {
    create?: XOR<companyCreateWithoutJob_offerInput, companyUncheckedCreateWithoutJob_offerInput>
    connectOrCreate?: companyCreateOrConnectWithoutJob_offerInput
    upsert?: companyUpsertWithoutJob_offerInput
    connect?: companyWhereUniqueInput
    update?: XOR<XOR<companyUpdateToOneWithWhereWithoutJob_offerInput, companyUpdateWithoutJob_offerInput>, companyUncheckedUpdateWithoutJob_offerInput>
  }

  export type applyUncheckedUpdateManyWithoutJob_offerNestedInput = {
    create?: XOR<applyCreateWithoutJob_offerInput, applyUncheckedCreateWithoutJob_offerInput> | applyCreateWithoutJob_offerInput[] | applyUncheckedCreateWithoutJob_offerInput[]
    connectOrCreate?: applyCreateOrConnectWithoutJob_offerInput | applyCreateOrConnectWithoutJob_offerInput[]
    upsert?: applyUpsertWithWhereUniqueWithoutJob_offerInput | applyUpsertWithWhereUniqueWithoutJob_offerInput[]
    createMany?: applyCreateManyJob_offerInputEnvelope
    set?: applyWhereUniqueInput | applyWhereUniqueInput[]
    disconnect?: applyWhereUniqueInput | applyWhereUniqueInput[]
    delete?: applyWhereUniqueInput | applyWhereUniqueInput[]
    connect?: applyWhereUniqueInput | applyWhereUniqueInput[]
    update?: applyUpdateWithWhereUniqueWithoutJob_offerInput | applyUpdateWithWhereUniqueWithoutJob_offerInput[]
    updateMany?: applyUpdateManyWithWhereWithoutJob_offerInput | applyUpdateManyWithWhereWithoutJob_offerInput[]
    deleteMany?: applyScalarWhereInput | applyScalarWhereInput[]
  }

  export type user_CreateNestedManyWithoutRole_userInput = {
    create?: XOR<user_CreateWithoutRole_userInput, user_UncheckedCreateWithoutRole_userInput> | user_CreateWithoutRole_userInput[] | user_UncheckedCreateWithoutRole_userInput[]
    connectOrCreate?: user_CreateOrConnectWithoutRole_userInput | user_CreateOrConnectWithoutRole_userInput[]
    createMany?: user_CreateManyRole_userInputEnvelope
    connect?: user_WhereUniqueInput | user_WhereUniqueInput[]
  }

  export type user_UncheckedCreateNestedManyWithoutRole_userInput = {
    create?: XOR<user_CreateWithoutRole_userInput, user_UncheckedCreateWithoutRole_userInput> | user_CreateWithoutRole_userInput[] | user_UncheckedCreateWithoutRole_userInput[]
    connectOrCreate?: user_CreateOrConnectWithoutRole_userInput | user_CreateOrConnectWithoutRole_userInput[]
    createMany?: user_CreateManyRole_userInputEnvelope
    connect?: user_WhereUniqueInput | user_WhereUniqueInput[]
  }

  export type user_UpdateManyWithoutRole_userNestedInput = {
    create?: XOR<user_CreateWithoutRole_userInput, user_UncheckedCreateWithoutRole_userInput> | user_CreateWithoutRole_userInput[] | user_UncheckedCreateWithoutRole_userInput[]
    connectOrCreate?: user_CreateOrConnectWithoutRole_userInput | user_CreateOrConnectWithoutRole_userInput[]
    upsert?: user_UpsertWithWhereUniqueWithoutRole_userInput | user_UpsertWithWhereUniqueWithoutRole_userInput[]
    createMany?: user_CreateManyRole_userInputEnvelope
    set?: user_WhereUniqueInput | user_WhereUniqueInput[]
    disconnect?: user_WhereUniqueInput | user_WhereUniqueInput[]
    delete?: user_WhereUniqueInput | user_WhereUniqueInput[]
    connect?: user_WhereUniqueInput | user_WhereUniqueInput[]
    update?: user_UpdateWithWhereUniqueWithoutRole_userInput | user_UpdateWithWhereUniqueWithoutRole_userInput[]
    updateMany?: user_UpdateManyWithWhereWithoutRole_userInput | user_UpdateManyWithWhereWithoutRole_userInput[]
    deleteMany?: user_ScalarWhereInput | user_ScalarWhereInput[]
  }

  export type user_UncheckedUpdateManyWithoutRole_userNestedInput = {
    create?: XOR<user_CreateWithoutRole_userInput, user_UncheckedCreateWithoutRole_userInput> | user_CreateWithoutRole_userInput[] | user_UncheckedCreateWithoutRole_userInput[]
    connectOrCreate?: user_CreateOrConnectWithoutRole_userInput | user_CreateOrConnectWithoutRole_userInput[]
    upsert?: user_UpsertWithWhereUniqueWithoutRole_userInput | user_UpsertWithWhereUniqueWithoutRole_userInput[]
    createMany?: user_CreateManyRole_userInputEnvelope
    set?: user_WhereUniqueInput | user_WhereUniqueInput[]
    disconnect?: user_WhereUniqueInput | user_WhereUniqueInput[]
    delete?: user_WhereUniqueInput | user_WhereUniqueInput[]
    connect?: user_WhereUniqueInput | user_WhereUniqueInput[]
    update?: user_UpdateWithWhereUniqueWithoutRole_userInput | user_UpdateWithWhereUniqueWithoutRole_userInput[]
    updateMany?: user_UpdateManyWithWhereWithoutRole_userInput | user_UpdateManyWithWhereWithoutRole_userInput[]
    deleteMany?: user_ScalarWhereInput | user_ScalarWhereInput[]
  }

  export type applyCreateNestedManyWithoutUser_Input = {
    create?: XOR<applyCreateWithoutUser_Input, applyUncheckedCreateWithoutUser_Input> | applyCreateWithoutUser_Input[] | applyUncheckedCreateWithoutUser_Input[]
    connectOrCreate?: applyCreateOrConnectWithoutUser_Input | applyCreateOrConnectWithoutUser_Input[]
    createMany?: applyCreateManyUser_InputEnvelope
    connect?: applyWhereUniqueInput | applyWhereUniqueInput[]
  }

  export type banishmentCreateNestedManyWithoutUser__banishment_fk_adminTouser_Input = {
    create?: XOR<banishmentCreateWithoutUser__banishment_fk_adminTouser_Input, banishmentUncheckedCreateWithoutUser__banishment_fk_adminTouser_Input> | banishmentCreateWithoutUser__banishment_fk_adminTouser_Input[] | banishmentUncheckedCreateWithoutUser__banishment_fk_adminTouser_Input[]
    connectOrCreate?: banishmentCreateOrConnectWithoutUser__banishment_fk_adminTouser_Input | banishmentCreateOrConnectWithoutUser__banishment_fk_adminTouser_Input[]
    createMany?: banishmentCreateManyUser__banishment_fk_adminTouser_InputEnvelope
    connect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
  }

  export type banishmentCreateNestedManyWithoutUser__banishment_fk_banished_userTouser_Input = {
    create?: XOR<banishmentCreateWithoutUser__banishment_fk_banished_userTouser_Input, banishmentUncheckedCreateWithoutUser__banishment_fk_banished_userTouser_Input> | banishmentCreateWithoutUser__banishment_fk_banished_userTouser_Input[] | banishmentUncheckedCreateWithoutUser__banishment_fk_banished_userTouser_Input[]
    connectOrCreate?: banishmentCreateOrConnectWithoutUser__banishment_fk_banished_userTouser_Input | banishmentCreateOrConnectWithoutUser__banishment_fk_banished_userTouser_Input[]
    createMany?: banishmentCreateManyUser__banishment_fk_banished_userTouser_InputEnvelope
    connect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
  }

  export type role_userCreateNestedOneWithoutUser_Input = {
    create?: XOR<role_userCreateWithoutUser_Input, role_userUncheckedCreateWithoutUser_Input>
    connectOrCreate?: role_userCreateOrConnectWithoutUser_Input
    connect?: role_userWhereUniqueInput
  }

  export type applyUncheckedCreateNestedManyWithoutUser_Input = {
    create?: XOR<applyCreateWithoutUser_Input, applyUncheckedCreateWithoutUser_Input> | applyCreateWithoutUser_Input[] | applyUncheckedCreateWithoutUser_Input[]
    connectOrCreate?: applyCreateOrConnectWithoutUser_Input | applyCreateOrConnectWithoutUser_Input[]
    createMany?: applyCreateManyUser_InputEnvelope
    connect?: applyWhereUniqueInput | applyWhereUniqueInput[]
  }

  export type banishmentUncheckedCreateNestedManyWithoutUser__banishment_fk_adminTouser_Input = {
    create?: XOR<banishmentCreateWithoutUser__banishment_fk_adminTouser_Input, banishmentUncheckedCreateWithoutUser__banishment_fk_adminTouser_Input> | banishmentCreateWithoutUser__banishment_fk_adminTouser_Input[] | banishmentUncheckedCreateWithoutUser__banishment_fk_adminTouser_Input[]
    connectOrCreate?: banishmentCreateOrConnectWithoutUser__banishment_fk_adminTouser_Input | banishmentCreateOrConnectWithoutUser__banishment_fk_adminTouser_Input[]
    createMany?: banishmentCreateManyUser__banishment_fk_adminTouser_InputEnvelope
    connect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
  }

  export type banishmentUncheckedCreateNestedManyWithoutUser__banishment_fk_banished_userTouser_Input = {
    create?: XOR<banishmentCreateWithoutUser__banishment_fk_banished_userTouser_Input, banishmentUncheckedCreateWithoutUser__banishment_fk_banished_userTouser_Input> | banishmentCreateWithoutUser__banishment_fk_banished_userTouser_Input[] | banishmentUncheckedCreateWithoutUser__banishment_fk_banished_userTouser_Input[]
    connectOrCreate?: banishmentCreateOrConnectWithoutUser__banishment_fk_banished_userTouser_Input | banishmentCreateOrConnectWithoutUser__banishment_fk_banished_userTouser_Input[]
    createMany?: banishmentCreateManyUser__banishment_fk_banished_userTouser_InputEnvelope
    connect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
  }

  export type applyUpdateManyWithoutUser_NestedInput = {
    create?: XOR<applyCreateWithoutUser_Input, applyUncheckedCreateWithoutUser_Input> | applyCreateWithoutUser_Input[] | applyUncheckedCreateWithoutUser_Input[]
    connectOrCreate?: applyCreateOrConnectWithoutUser_Input | applyCreateOrConnectWithoutUser_Input[]
    upsert?: applyUpsertWithWhereUniqueWithoutUser_Input | applyUpsertWithWhereUniqueWithoutUser_Input[]
    createMany?: applyCreateManyUser_InputEnvelope
    set?: applyWhereUniqueInput | applyWhereUniqueInput[]
    disconnect?: applyWhereUniqueInput | applyWhereUniqueInput[]
    delete?: applyWhereUniqueInput | applyWhereUniqueInput[]
    connect?: applyWhereUniqueInput | applyWhereUniqueInput[]
    update?: applyUpdateWithWhereUniqueWithoutUser_Input | applyUpdateWithWhereUniqueWithoutUser_Input[]
    updateMany?: applyUpdateManyWithWhereWithoutUser_Input | applyUpdateManyWithWhereWithoutUser_Input[]
    deleteMany?: applyScalarWhereInput | applyScalarWhereInput[]
  }

  export type banishmentUpdateManyWithoutUser__banishment_fk_adminTouser_NestedInput = {
    create?: XOR<banishmentCreateWithoutUser__banishment_fk_adminTouser_Input, banishmentUncheckedCreateWithoutUser__banishment_fk_adminTouser_Input> | banishmentCreateWithoutUser__banishment_fk_adminTouser_Input[] | banishmentUncheckedCreateWithoutUser__banishment_fk_adminTouser_Input[]
    connectOrCreate?: banishmentCreateOrConnectWithoutUser__banishment_fk_adminTouser_Input | banishmentCreateOrConnectWithoutUser__banishment_fk_adminTouser_Input[]
    upsert?: banishmentUpsertWithWhereUniqueWithoutUser__banishment_fk_adminTouser_Input | banishmentUpsertWithWhereUniqueWithoutUser__banishment_fk_adminTouser_Input[]
    createMany?: banishmentCreateManyUser__banishment_fk_adminTouser_InputEnvelope
    set?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    disconnect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    delete?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    connect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    update?: banishmentUpdateWithWhereUniqueWithoutUser__banishment_fk_adminTouser_Input | banishmentUpdateWithWhereUniqueWithoutUser__banishment_fk_adminTouser_Input[]
    updateMany?: banishmentUpdateManyWithWhereWithoutUser__banishment_fk_adminTouser_Input | banishmentUpdateManyWithWhereWithoutUser__banishment_fk_adminTouser_Input[]
    deleteMany?: banishmentScalarWhereInput | banishmentScalarWhereInput[]
  }

  export type banishmentUpdateManyWithoutUser__banishment_fk_banished_userTouser_NestedInput = {
    create?: XOR<banishmentCreateWithoutUser__banishment_fk_banished_userTouser_Input, banishmentUncheckedCreateWithoutUser__banishment_fk_banished_userTouser_Input> | banishmentCreateWithoutUser__banishment_fk_banished_userTouser_Input[] | banishmentUncheckedCreateWithoutUser__banishment_fk_banished_userTouser_Input[]
    connectOrCreate?: banishmentCreateOrConnectWithoutUser__banishment_fk_banished_userTouser_Input | banishmentCreateOrConnectWithoutUser__banishment_fk_banished_userTouser_Input[]
    upsert?: banishmentUpsertWithWhereUniqueWithoutUser__banishment_fk_banished_userTouser_Input | banishmentUpsertWithWhereUniqueWithoutUser__banishment_fk_banished_userTouser_Input[]
    createMany?: banishmentCreateManyUser__banishment_fk_banished_userTouser_InputEnvelope
    set?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    disconnect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    delete?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    connect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    update?: banishmentUpdateWithWhereUniqueWithoutUser__banishment_fk_banished_userTouser_Input | banishmentUpdateWithWhereUniqueWithoutUser__banishment_fk_banished_userTouser_Input[]
    updateMany?: banishmentUpdateManyWithWhereWithoutUser__banishment_fk_banished_userTouser_Input | banishmentUpdateManyWithWhereWithoutUser__banishment_fk_banished_userTouser_Input[]
    deleteMany?: banishmentScalarWhereInput | banishmentScalarWhereInput[]
  }

  export type role_userUpdateOneRequiredWithoutUser_NestedInput = {
    create?: XOR<role_userCreateWithoutUser_Input, role_userUncheckedCreateWithoutUser_Input>
    connectOrCreate?: role_userCreateOrConnectWithoutUser_Input
    upsert?: role_userUpsertWithoutUser_Input
    connect?: role_userWhereUniqueInput
    update?: XOR<XOR<role_userUpdateToOneWithWhereWithoutUser_Input, role_userUpdateWithoutUser_Input>, role_userUncheckedUpdateWithoutUser_Input>
  }

  export type applyUncheckedUpdateManyWithoutUser_NestedInput = {
    create?: XOR<applyCreateWithoutUser_Input, applyUncheckedCreateWithoutUser_Input> | applyCreateWithoutUser_Input[] | applyUncheckedCreateWithoutUser_Input[]
    connectOrCreate?: applyCreateOrConnectWithoutUser_Input | applyCreateOrConnectWithoutUser_Input[]
    upsert?: applyUpsertWithWhereUniqueWithoutUser_Input | applyUpsertWithWhereUniqueWithoutUser_Input[]
    createMany?: applyCreateManyUser_InputEnvelope
    set?: applyWhereUniqueInput | applyWhereUniqueInput[]
    disconnect?: applyWhereUniqueInput | applyWhereUniqueInput[]
    delete?: applyWhereUniqueInput | applyWhereUniqueInput[]
    connect?: applyWhereUniqueInput | applyWhereUniqueInput[]
    update?: applyUpdateWithWhereUniqueWithoutUser_Input | applyUpdateWithWhereUniqueWithoutUser_Input[]
    updateMany?: applyUpdateManyWithWhereWithoutUser_Input | applyUpdateManyWithWhereWithoutUser_Input[]
    deleteMany?: applyScalarWhereInput | applyScalarWhereInput[]
  }

  export type banishmentUncheckedUpdateManyWithoutUser__banishment_fk_adminTouser_NestedInput = {
    create?: XOR<banishmentCreateWithoutUser__banishment_fk_adminTouser_Input, banishmentUncheckedCreateWithoutUser__banishment_fk_adminTouser_Input> | banishmentCreateWithoutUser__banishment_fk_adminTouser_Input[] | banishmentUncheckedCreateWithoutUser__banishment_fk_adminTouser_Input[]
    connectOrCreate?: banishmentCreateOrConnectWithoutUser__banishment_fk_adminTouser_Input | banishmentCreateOrConnectWithoutUser__banishment_fk_adminTouser_Input[]
    upsert?: banishmentUpsertWithWhereUniqueWithoutUser__banishment_fk_adminTouser_Input | banishmentUpsertWithWhereUniqueWithoutUser__banishment_fk_adminTouser_Input[]
    createMany?: banishmentCreateManyUser__banishment_fk_adminTouser_InputEnvelope
    set?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    disconnect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    delete?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    connect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    update?: banishmentUpdateWithWhereUniqueWithoutUser__banishment_fk_adminTouser_Input | banishmentUpdateWithWhereUniqueWithoutUser__banishment_fk_adminTouser_Input[]
    updateMany?: banishmentUpdateManyWithWhereWithoutUser__banishment_fk_adminTouser_Input | banishmentUpdateManyWithWhereWithoutUser__banishment_fk_adminTouser_Input[]
    deleteMany?: banishmentScalarWhereInput | banishmentScalarWhereInput[]
  }

  export type banishmentUncheckedUpdateManyWithoutUser__banishment_fk_banished_userTouser_NestedInput = {
    create?: XOR<banishmentCreateWithoutUser__banishment_fk_banished_userTouser_Input, banishmentUncheckedCreateWithoutUser__banishment_fk_banished_userTouser_Input> | banishmentCreateWithoutUser__banishment_fk_banished_userTouser_Input[] | banishmentUncheckedCreateWithoutUser__banishment_fk_banished_userTouser_Input[]
    connectOrCreate?: banishmentCreateOrConnectWithoutUser__banishment_fk_banished_userTouser_Input | banishmentCreateOrConnectWithoutUser__banishment_fk_banished_userTouser_Input[]
    upsert?: banishmentUpsertWithWhereUniqueWithoutUser__banishment_fk_banished_userTouser_Input | banishmentUpsertWithWhereUniqueWithoutUser__banishment_fk_banished_userTouser_Input[]
    createMany?: banishmentCreateManyUser__banishment_fk_banished_userTouser_InputEnvelope
    set?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    disconnect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    delete?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    connect?: banishmentWhereUniqueInput | banishmentWhereUniqueInput[]
    update?: banishmentUpdateWithWhereUniqueWithoutUser__banishment_fk_banished_userTouser_Input | banishmentUpdateWithWhereUniqueWithoutUser__banishment_fk_banished_userTouser_Input[]
    updateMany?: banishmentUpdateManyWithWhereWithoutUser__banishment_fk_banished_userTouser_Input | banishmentUpdateManyWithWhereWithoutUser__banishment_fk_banished_userTouser_Input[]
    deleteMany?: banishmentScalarWhereInput | banishmentScalarWhereInput[]
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type job_offerCreateWithoutApplyInput = {
    title: string
    description: string
    location: string
    contract_type: string
    published_at: Date | string
    company: companyCreateNestedOneWithoutJob_offerInput
  }

  export type job_offerUncheckedCreateWithoutApplyInput = {
    id_job_offer?: number
    title: string
    description: string
    location: string
    contract_type: string
    published_at: Date | string
    id_company: number
  }

  export type job_offerCreateOrConnectWithoutApplyInput = {
    where: job_offerWhereUniqueInput
    create: XOR<job_offerCreateWithoutApplyInput, job_offerUncheckedCreateWithoutApplyInput>
  }

  export type user_CreateWithoutApplyInput = {
    firstname: string
    lastname: string
    email: string
    password: string
    created_at: Date | string
    gender?: string | null
    banishment_banishment_fk_adminTouser_?: banishmentCreateNestedManyWithoutUser__banishment_fk_adminTouser_Input
    banishment_banishment_fk_banished_userTouser_?: banishmentCreateNestedManyWithoutUser__banishment_fk_banished_userTouser_Input
    role_user: role_userCreateNestedOneWithoutUser_Input
  }

  export type user_UncheckedCreateWithoutApplyInput = {
    id_user?: number
    firstname: string
    lastname: string
    email: string
    password: string
    created_at: Date | string
    gender?: string | null
    id_role_user: number
    banishment_banishment_fk_adminTouser_?: banishmentUncheckedCreateNestedManyWithoutUser__banishment_fk_adminTouser_Input
    banishment_banishment_fk_banished_userTouser_?: banishmentUncheckedCreateNestedManyWithoutUser__banishment_fk_banished_userTouser_Input
  }

  export type user_CreateOrConnectWithoutApplyInput = {
    where: user_WhereUniqueInput
    create: XOR<user_CreateWithoutApplyInput, user_UncheckedCreateWithoutApplyInput>
  }

  export type job_offerUpsertWithoutApplyInput = {
    update: XOR<job_offerUpdateWithoutApplyInput, job_offerUncheckedUpdateWithoutApplyInput>
    create: XOR<job_offerCreateWithoutApplyInput, job_offerUncheckedCreateWithoutApplyInput>
    where?: job_offerWhereInput
  }

  export type job_offerUpdateToOneWithWhereWithoutApplyInput = {
    where?: job_offerWhereInput
    data: XOR<job_offerUpdateWithoutApplyInput, job_offerUncheckedUpdateWithoutApplyInput>
  }

  export type job_offerUpdateWithoutApplyInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    contract_type?: StringFieldUpdateOperationsInput | string
    published_at?: DateTimeFieldUpdateOperationsInput | Date | string
    company?: companyUpdateOneRequiredWithoutJob_offerNestedInput
  }

  export type job_offerUncheckedUpdateWithoutApplyInput = {
    id_job_offer?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    contract_type?: StringFieldUpdateOperationsInput | string
    published_at?: DateTimeFieldUpdateOperationsInput | Date | string
    id_company?: IntFieldUpdateOperationsInput | number
  }

  export type user_UpsertWithoutApplyInput = {
    update: XOR<user_UpdateWithoutApplyInput, user_UncheckedUpdateWithoutApplyInput>
    create: XOR<user_CreateWithoutApplyInput, user_UncheckedCreateWithoutApplyInput>
    where?: user_WhereInput
  }

  export type user_UpdateToOneWithWhereWithoutApplyInput = {
    where?: user_WhereInput
    data: XOR<user_UpdateWithoutApplyInput, user_UncheckedUpdateWithoutApplyInput>
  }

  export type user_UpdateWithoutApplyInput = {
    firstname?: StringFieldUpdateOperationsInput | string
    lastname?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    banishment_banishment_fk_adminTouser_?: banishmentUpdateManyWithoutUser__banishment_fk_adminTouser_NestedInput
    banishment_banishment_fk_banished_userTouser_?: banishmentUpdateManyWithoutUser__banishment_fk_banished_userTouser_NestedInput
    role_user?: role_userUpdateOneRequiredWithoutUser_NestedInput
  }

  export type user_UncheckedUpdateWithoutApplyInput = {
    id_user?: IntFieldUpdateOperationsInput | number
    firstname?: StringFieldUpdateOperationsInput | string
    lastname?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    id_role_user?: IntFieldUpdateOperationsInput | number
    banishment_banishment_fk_adminTouser_?: banishmentUncheckedUpdateManyWithoutUser__banishment_fk_adminTouser_NestedInput
    banishment_banishment_fk_banished_userTouser_?: banishmentUncheckedUpdateManyWithoutUser__banishment_fk_banished_userTouser_NestedInput
  }

  export type user_CreateWithoutBanishment_banishment_fk_adminTouser_Input = {
    firstname: string
    lastname: string
    email: string
    password: string
    created_at: Date | string
    gender?: string | null
    apply?: applyCreateNestedManyWithoutUser_Input
    banishment_banishment_fk_banished_userTouser_?: banishmentCreateNestedManyWithoutUser__banishment_fk_banished_userTouser_Input
    role_user: role_userCreateNestedOneWithoutUser_Input
  }

  export type user_UncheckedCreateWithoutBanishment_banishment_fk_adminTouser_Input = {
    id_user?: number
    firstname: string
    lastname: string
    email: string
    password: string
    created_at: Date | string
    gender?: string | null
    id_role_user: number
    apply?: applyUncheckedCreateNestedManyWithoutUser_Input
    banishment_banishment_fk_banished_userTouser_?: banishmentUncheckedCreateNestedManyWithoutUser__banishment_fk_banished_userTouser_Input
  }

  export type user_CreateOrConnectWithoutBanishment_banishment_fk_adminTouser_Input = {
    where: user_WhereUniqueInput
    create: XOR<user_CreateWithoutBanishment_banishment_fk_adminTouser_Input, user_UncheckedCreateWithoutBanishment_banishment_fk_adminTouser_Input>
  }

  export type companyCreateWithoutBanishmentInput = {
    name: string
    description: string
    website?: string | null
    created_at: Date | string
    job_offer?: job_offerCreateNestedManyWithoutCompanyInput
  }

  export type companyUncheckedCreateWithoutBanishmentInput = {
    id_company?: number
    name: string
    description: string
    website?: string | null
    created_at: Date | string
    job_offer?: job_offerUncheckedCreateNestedManyWithoutCompanyInput
  }

  export type companyCreateOrConnectWithoutBanishmentInput = {
    where: companyWhereUniqueInput
    create: XOR<companyCreateWithoutBanishmentInput, companyUncheckedCreateWithoutBanishmentInput>
  }

  export type user_CreateWithoutBanishment_banishment_fk_banished_userTouser_Input = {
    firstname: string
    lastname: string
    email: string
    password: string
    created_at: Date | string
    gender?: string | null
    apply?: applyCreateNestedManyWithoutUser_Input
    banishment_banishment_fk_adminTouser_?: banishmentCreateNestedManyWithoutUser__banishment_fk_adminTouser_Input
    role_user: role_userCreateNestedOneWithoutUser_Input
  }

  export type user_UncheckedCreateWithoutBanishment_banishment_fk_banished_userTouser_Input = {
    id_user?: number
    firstname: string
    lastname: string
    email: string
    password: string
    created_at: Date | string
    gender?: string | null
    id_role_user: number
    apply?: applyUncheckedCreateNestedManyWithoutUser_Input
    banishment_banishment_fk_adminTouser_?: banishmentUncheckedCreateNestedManyWithoutUser__banishment_fk_adminTouser_Input
  }

  export type user_CreateOrConnectWithoutBanishment_banishment_fk_banished_userTouser_Input = {
    where: user_WhereUniqueInput
    create: XOR<user_CreateWithoutBanishment_banishment_fk_banished_userTouser_Input, user_UncheckedCreateWithoutBanishment_banishment_fk_banished_userTouser_Input>
  }

  export type user_UpsertWithoutBanishment_banishment_fk_adminTouser_Input = {
    update: XOR<user_UpdateWithoutBanishment_banishment_fk_adminTouser_Input, user_UncheckedUpdateWithoutBanishment_banishment_fk_adminTouser_Input>
    create: XOR<user_CreateWithoutBanishment_banishment_fk_adminTouser_Input, user_UncheckedCreateWithoutBanishment_banishment_fk_adminTouser_Input>
    where?: user_WhereInput
  }

  export type user_UpdateToOneWithWhereWithoutBanishment_banishment_fk_adminTouser_Input = {
    where?: user_WhereInput
    data: XOR<user_UpdateWithoutBanishment_banishment_fk_adminTouser_Input, user_UncheckedUpdateWithoutBanishment_banishment_fk_adminTouser_Input>
  }

  export type user_UpdateWithoutBanishment_banishment_fk_adminTouser_Input = {
    firstname?: StringFieldUpdateOperationsInput | string
    lastname?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    apply?: applyUpdateManyWithoutUser_NestedInput
    banishment_banishment_fk_banished_userTouser_?: banishmentUpdateManyWithoutUser__banishment_fk_banished_userTouser_NestedInput
    role_user?: role_userUpdateOneRequiredWithoutUser_NestedInput
  }

  export type user_UncheckedUpdateWithoutBanishment_banishment_fk_adminTouser_Input = {
    id_user?: IntFieldUpdateOperationsInput | number
    firstname?: StringFieldUpdateOperationsInput | string
    lastname?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    id_role_user?: IntFieldUpdateOperationsInput | number
    apply?: applyUncheckedUpdateManyWithoutUser_NestedInput
    banishment_banishment_fk_banished_userTouser_?: banishmentUncheckedUpdateManyWithoutUser__banishment_fk_banished_userTouser_NestedInput
  }

  export type companyUpsertWithoutBanishmentInput = {
    update: XOR<companyUpdateWithoutBanishmentInput, companyUncheckedUpdateWithoutBanishmentInput>
    create: XOR<companyCreateWithoutBanishmentInput, companyUncheckedCreateWithoutBanishmentInput>
    where?: companyWhereInput
  }

  export type companyUpdateToOneWithWhereWithoutBanishmentInput = {
    where?: companyWhereInput
    data: XOR<companyUpdateWithoutBanishmentInput, companyUncheckedUpdateWithoutBanishmentInput>
  }

  export type companyUpdateWithoutBanishmentInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    job_offer?: job_offerUpdateManyWithoutCompanyNestedInput
  }

  export type companyUncheckedUpdateWithoutBanishmentInput = {
    id_company?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    job_offer?: job_offerUncheckedUpdateManyWithoutCompanyNestedInput
  }

  export type user_UpsertWithoutBanishment_banishment_fk_banished_userTouser_Input = {
    update: XOR<user_UpdateWithoutBanishment_banishment_fk_banished_userTouser_Input, user_UncheckedUpdateWithoutBanishment_banishment_fk_banished_userTouser_Input>
    create: XOR<user_CreateWithoutBanishment_banishment_fk_banished_userTouser_Input, user_UncheckedCreateWithoutBanishment_banishment_fk_banished_userTouser_Input>
    where?: user_WhereInput
  }

  export type user_UpdateToOneWithWhereWithoutBanishment_banishment_fk_banished_userTouser_Input = {
    where?: user_WhereInput
    data: XOR<user_UpdateWithoutBanishment_banishment_fk_banished_userTouser_Input, user_UncheckedUpdateWithoutBanishment_banishment_fk_banished_userTouser_Input>
  }

  export type user_UpdateWithoutBanishment_banishment_fk_banished_userTouser_Input = {
    firstname?: StringFieldUpdateOperationsInput | string
    lastname?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    apply?: applyUpdateManyWithoutUser_NestedInput
    banishment_banishment_fk_adminTouser_?: banishmentUpdateManyWithoutUser__banishment_fk_adminTouser_NestedInput
    role_user?: role_userUpdateOneRequiredWithoutUser_NestedInput
  }

  export type user_UncheckedUpdateWithoutBanishment_banishment_fk_banished_userTouser_Input = {
    id_user?: IntFieldUpdateOperationsInput | number
    firstname?: StringFieldUpdateOperationsInput | string
    lastname?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    id_role_user?: IntFieldUpdateOperationsInput | number
    apply?: applyUncheckedUpdateManyWithoutUser_NestedInput
    banishment_banishment_fk_adminTouser_?: banishmentUncheckedUpdateManyWithoutUser__banishment_fk_adminTouser_NestedInput
  }

  export type banishmentCreateWithoutCompanyInput = {
    start_date: Date | string
    end_date: Date | string
    user__banishment_fk_adminTouser_: user_CreateNestedOneWithoutBanishment_banishment_fk_adminTouser_Input
    user__banishment_fk_banished_userTouser_?: user_CreateNestedOneWithoutBanishment_banishment_fk_banished_userTouser_Input
  }

  export type banishmentUncheckedCreateWithoutCompanyInput = {
    id_banishment?: number
    start_date: Date | string
    end_date: Date | string
    fk_banished_user?: number | null
    fk_admin: number
  }

  export type banishmentCreateOrConnectWithoutCompanyInput = {
    where: banishmentWhereUniqueInput
    create: XOR<banishmentCreateWithoutCompanyInput, banishmentUncheckedCreateWithoutCompanyInput>
  }

  export type banishmentCreateManyCompanyInputEnvelope = {
    data: banishmentCreateManyCompanyInput | banishmentCreateManyCompanyInput[]
    skipDuplicates?: boolean
  }

  export type job_offerCreateWithoutCompanyInput = {
    title: string
    description: string
    location: string
    contract_type: string
    published_at: Date | string
    apply?: applyCreateNestedManyWithoutJob_offerInput
  }

  export type job_offerUncheckedCreateWithoutCompanyInput = {
    id_job_offer?: number
    title: string
    description: string
    location: string
    contract_type: string
    published_at: Date | string
    apply?: applyUncheckedCreateNestedManyWithoutJob_offerInput
  }

  export type job_offerCreateOrConnectWithoutCompanyInput = {
    where: job_offerWhereUniqueInput
    create: XOR<job_offerCreateWithoutCompanyInput, job_offerUncheckedCreateWithoutCompanyInput>
  }

  export type job_offerCreateManyCompanyInputEnvelope = {
    data: job_offerCreateManyCompanyInput | job_offerCreateManyCompanyInput[]
    skipDuplicates?: boolean
  }

  export type banishmentUpsertWithWhereUniqueWithoutCompanyInput = {
    where: banishmentWhereUniqueInput
    update: XOR<banishmentUpdateWithoutCompanyInput, banishmentUncheckedUpdateWithoutCompanyInput>
    create: XOR<banishmentCreateWithoutCompanyInput, banishmentUncheckedCreateWithoutCompanyInput>
  }

  export type banishmentUpdateWithWhereUniqueWithoutCompanyInput = {
    where: banishmentWhereUniqueInput
    data: XOR<banishmentUpdateWithoutCompanyInput, banishmentUncheckedUpdateWithoutCompanyInput>
  }

  export type banishmentUpdateManyWithWhereWithoutCompanyInput = {
    where: banishmentScalarWhereInput
    data: XOR<banishmentUpdateManyMutationInput, banishmentUncheckedUpdateManyWithoutCompanyInput>
  }

  export type banishmentScalarWhereInput = {
    AND?: banishmentScalarWhereInput | banishmentScalarWhereInput[]
    OR?: banishmentScalarWhereInput[]
    NOT?: banishmentScalarWhereInput | banishmentScalarWhereInput[]
    id_banishment?: IntFilter<"banishment"> | number
    start_date?: DateTimeFilter<"banishment"> | Date | string
    end_date?: DateTimeFilter<"banishment"> | Date | string
    fk_banished_user?: IntNullableFilter<"banishment"> | number | null
    fk_banished_company?: IntNullableFilter<"banishment"> | number | null
    fk_admin?: IntFilter<"banishment"> | number
  }

  export type job_offerUpsertWithWhereUniqueWithoutCompanyInput = {
    where: job_offerWhereUniqueInput
    update: XOR<job_offerUpdateWithoutCompanyInput, job_offerUncheckedUpdateWithoutCompanyInput>
    create: XOR<job_offerCreateWithoutCompanyInput, job_offerUncheckedCreateWithoutCompanyInput>
  }

  export type job_offerUpdateWithWhereUniqueWithoutCompanyInput = {
    where: job_offerWhereUniqueInput
    data: XOR<job_offerUpdateWithoutCompanyInput, job_offerUncheckedUpdateWithoutCompanyInput>
  }

  export type job_offerUpdateManyWithWhereWithoutCompanyInput = {
    where: job_offerScalarWhereInput
    data: XOR<job_offerUpdateManyMutationInput, job_offerUncheckedUpdateManyWithoutCompanyInput>
  }

  export type job_offerScalarWhereInput = {
    AND?: job_offerScalarWhereInput | job_offerScalarWhereInput[]
    OR?: job_offerScalarWhereInput[]
    NOT?: job_offerScalarWhereInput | job_offerScalarWhereInput[]
    id_job_offer?: IntFilter<"job_offer"> | number
    title?: StringFilter<"job_offer"> | string
    description?: StringFilter<"job_offer"> | string
    location?: StringFilter<"job_offer"> | string
    contract_type?: StringFilter<"job_offer"> | string
    published_at?: DateTimeFilter<"job_offer"> | Date | string
    id_company?: IntFilter<"job_offer"> | number
  }

  export type applyCreateWithoutJob_offerInput = {
    application_date: Date | string
    status: string
    user_: user_CreateNestedOneWithoutApplyInput
  }

  export type applyUncheckedCreateWithoutJob_offerInput = {
    id_user: number
    application_date: Date | string
    status: string
  }

  export type applyCreateOrConnectWithoutJob_offerInput = {
    where: applyWhereUniqueInput
    create: XOR<applyCreateWithoutJob_offerInput, applyUncheckedCreateWithoutJob_offerInput>
  }

  export type applyCreateManyJob_offerInputEnvelope = {
    data: applyCreateManyJob_offerInput | applyCreateManyJob_offerInput[]
    skipDuplicates?: boolean
  }

  export type companyCreateWithoutJob_offerInput = {
    name: string
    description: string
    website?: string | null
    created_at: Date | string
    banishment?: banishmentCreateNestedManyWithoutCompanyInput
  }

  export type companyUncheckedCreateWithoutJob_offerInput = {
    id_company?: number
    name: string
    description: string
    website?: string | null
    created_at: Date | string
    banishment?: banishmentUncheckedCreateNestedManyWithoutCompanyInput
  }

  export type companyCreateOrConnectWithoutJob_offerInput = {
    where: companyWhereUniqueInput
    create: XOR<companyCreateWithoutJob_offerInput, companyUncheckedCreateWithoutJob_offerInput>
  }

  export type applyUpsertWithWhereUniqueWithoutJob_offerInput = {
    where: applyWhereUniqueInput
    update: XOR<applyUpdateWithoutJob_offerInput, applyUncheckedUpdateWithoutJob_offerInput>
    create: XOR<applyCreateWithoutJob_offerInput, applyUncheckedCreateWithoutJob_offerInput>
  }

  export type applyUpdateWithWhereUniqueWithoutJob_offerInput = {
    where: applyWhereUniqueInput
    data: XOR<applyUpdateWithoutJob_offerInput, applyUncheckedUpdateWithoutJob_offerInput>
  }

  export type applyUpdateManyWithWhereWithoutJob_offerInput = {
    where: applyScalarWhereInput
    data: XOR<applyUpdateManyMutationInput, applyUncheckedUpdateManyWithoutJob_offerInput>
  }

  export type applyScalarWhereInput = {
    AND?: applyScalarWhereInput | applyScalarWhereInput[]
    OR?: applyScalarWhereInput[]
    NOT?: applyScalarWhereInput | applyScalarWhereInput[]
    id_user?: IntFilter<"apply"> | number
    id_job_offer?: IntFilter<"apply"> | number
    application_date?: DateTimeFilter<"apply"> | Date | string
    status?: StringFilter<"apply"> | string
  }

  export type companyUpsertWithoutJob_offerInput = {
    update: XOR<companyUpdateWithoutJob_offerInput, companyUncheckedUpdateWithoutJob_offerInput>
    create: XOR<companyCreateWithoutJob_offerInput, companyUncheckedCreateWithoutJob_offerInput>
    where?: companyWhereInput
  }

  export type companyUpdateToOneWithWhereWithoutJob_offerInput = {
    where?: companyWhereInput
    data: XOR<companyUpdateWithoutJob_offerInput, companyUncheckedUpdateWithoutJob_offerInput>
  }

  export type companyUpdateWithoutJob_offerInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    banishment?: banishmentUpdateManyWithoutCompanyNestedInput
  }

  export type companyUncheckedUpdateWithoutJob_offerInput = {
    id_company?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    website?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    banishment?: banishmentUncheckedUpdateManyWithoutCompanyNestedInput
  }

  export type user_CreateWithoutRole_userInput = {
    firstname: string
    lastname: string
    email: string
    password: string
    created_at: Date | string
    gender?: string | null
    apply?: applyCreateNestedManyWithoutUser_Input
    banishment_banishment_fk_adminTouser_?: banishmentCreateNestedManyWithoutUser__banishment_fk_adminTouser_Input
    banishment_banishment_fk_banished_userTouser_?: banishmentCreateNestedManyWithoutUser__banishment_fk_banished_userTouser_Input
  }

  export type user_UncheckedCreateWithoutRole_userInput = {
    id_user?: number
    firstname: string
    lastname: string
    email: string
    password: string
    created_at: Date | string
    gender?: string | null
    apply?: applyUncheckedCreateNestedManyWithoutUser_Input
    banishment_banishment_fk_adminTouser_?: banishmentUncheckedCreateNestedManyWithoutUser__banishment_fk_adminTouser_Input
    banishment_banishment_fk_banished_userTouser_?: banishmentUncheckedCreateNestedManyWithoutUser__banishment_fk_banished_userTouser_Input
  }

  export type user_CreateOrConnectWithoutRole_userInput = {
    where: user_WhereUniqueInput
    create: XOR<user_CreateWithoutRole_userInput, user_UncheckedCreateWithoutRole_userInput>
  }

  export type user_CreateManyRole_userInputEnvelope = {
    data: user_CreateManyRole_userInput | user_CreateManyRole_userInput[]
    skipDuplicates?: boolean
  }

  export type user_UpsertWithWhereUniqueWithoutRole_userInput = {
    where: user_WhereUniqueInput
    update: XOR<user_UpdateWithoutRole_userInput, user_UncheckedUpdateWithoutRole_userInput>
    create: XOR<user_CreateWithoutRole_userInput, user_UncheckedCreateWithoutRole_userInput>
  }

  export type user_UpdateWithWhereUniqueWithoutRole_userInput = {
    where: user_WhereUniqueInput
    data: XOR<user_UpdateWithoutRole_userInput, user_UncheckedUpdateWithoutRole_userInput>
  }

  export type user_UpdateManyWithWhereWithoutRole_userInput = {
    where: user_ScalarWhereInput
    data: XOR<user_UpdateManyMutationInput, user_UncheckedUpdateManyWithoutRole_userInput>
  }

  export type user_ScalarWhereInput = {
    AND?: user_ScalarWhereInput | user_ScalarWhereInput[]
    OR?: user_ScalarWhereInput[]
    NOT?: user_ScalarWhereInput | user_ScalarWhereInput[]
    id_user?: IntFilter<"user_"> | number
    firstname?: StringFilter<"user_"> | string
    lastname?: StringFilter<"user_"> | string
    email?: StringFilter<"user_"> | string
    password?: StringFilter<"user_"> | string
    created_at?: DateTimeFilter<"user_"> | Date | string
    gender?: StringNullableFilter<"user_"> | string | null
    id_role_user?: IntFilter<"user_"> | number
  }

  export type applyCreateWithoutUser_Input = {
    application_date: Date | string
    status: string
    job_offer: job_offerCreateNestedOneWithoutApplyInput
  }

  export type applyUncheckedCreateWithoutUser_Input = {
    id_job_offer: number
    application_date: Date | string
    status: string
  }

  export type applyCreateOrConnectWithoutUser_Input = {
    where: applyWhereUniqueInput
    create: XOR<applyCreateWithoutUser_Input, applyUncheckedCreateWithoutUser_Input>
  }

  export type applyCreateManyUser_InputEnvelope = {
    data: applyCreateManyUser_Input | applyCreateManyUser_Input[]
    skipDuplicates?: boolean
  }

  export type banishmentCreateWithoutUser__banishment_fk_adminTouser_Input = {
    start_date: Date | string
    end_date: Date | string
    company?: companyCreateNestedOneWithoutBanishmentInput
    user__banishment_fk_banished_userTouser_?: user_CreateNestedOneWithoutBanishment_banishment_fk_banished_userTouser_Input
  }

  export type banishmentUncheckedCreateWithoutUser__banishment_fk_adminTouser_Input = {
    id_banishment?: number
    start_date: Date | string
    end_date: Date | string
    fk_banished_user?: number | null
    fk_banished_company?: number | null
  }

  export type banishmentCreateOrConnectWithoutUser__banishment_fk_adminTouser_Input = {
    where: banishmentWhereUniqueInput
    create: XOR<banishmentCreateWithoutUser__banishment_fk_adminTouser_Input, banishmentUncheckedCreateWithoutUser__banishment_fk_adminTouser_Input>
  }

  export type banishmentCreateManyUser__banishment_fk_adminTouser_InputEnvelope = {
    data: banishmentCreateManyUser__banishment_fk_adminTouser_Input | banishmentCreateManyUser__banishment_fk_adminTouser_Input[]
    skipDuplicates?: boolean
  }

  export type banishmentCreateWithoutUser__banishment_fk_banished_userTouser_Input = {
    start_date: Date | string
    end_date: Date | string
    user__banishment_fk_adminTouser_: user_CreateNestedOneWithoutBanishment_banishment_fk_adminTouser_Input
    company?: companyCreateNestedOneWithoutBanishmentInput
  }

  export type banishmentUncheckedCreateWithoutUser__banishment_fk_banished_userTouser_Input = {
    id_banishment?: number
    start_date: Date | string
    end_date: Date | string
    fk_banished_company?: number | null
    fk_admin: number
  }

  export type banishmentCreateOrConnectWithoutUser__banishment_fk_banished_userTouser_Input = {
    where: banishmentWhereUniqueInput
    create: XOR<banishmentCreateWithoutUser__banishment_fk_banished_userTouser_Input, banishmentUncheckedCreateWithoutUser__banishment_fk_banished_userTouser_Input>
  }

  export type banishmentCreateManyUser__banishment_fk_banished_userTouser_InputEnvelope = {
    data: banishmentCreateManyUser__banishment_fk_banished_userTouser_Input | banishmentCreateManyUser__banishment_fk_banished_userTouser_Input[]
    skipDuplicates?: boolean
  }

  export type role_userCreateWithoutUser_Input = {
    role_user: string
  }

  export type role_userUncheckedCreateWithoutUser_Input = {
    id_role_user?: number
    role_user: string
  }

  export type role_userCreateOrConnectWithoutUser_Input = {
    where: role_userWhereUniqueInput
    create: XOR<role_userCreateWithoutUser_Input, role_userUncheckedCreateWithoutUser_Input>
  }

  export type applyUpsertWithWhereUniqueWithoutUser_Input = {
    where: applyWhereUniqueInput
    update: XOR<applyUpdateWithoutUser_Input, applyUncheckedUpdateWithoutUser_Input>
    create: XOR<applyCreateWithoutUser_Input, applyUncheckedCreateWithoutUser_Input>
  }

  export type applyUpdateWithWhereUniqueWithoutUser_Input = {
    where: applyWhereUniqueInput
    data: XOR<applyUpdateWithoutUser_Input, applyUncheckedUpdateWithoutUser_Input>
  }

  export type applyUpdateManyWithWhereWithoutUser_Input = {
    where: applyScalarWhereInput
    data: XOR<applyUpdateManyMutationInput, applyUncheckedUpdateManyWithoutUser_Input>
  }

  export type banishmentUpsertWithWhereUniqueWithoutUser__banishment_fk_adminTouser_Input = {
    where: banishmentWhereUniqueInput
    update: XOR<banishmentUpdateWithoutUser__banishment_fk_adminTouser_Input, banishmentUncheckedUpdateWithoutUser__banishment_fk_adminTouser_Input>
    create: XOR<banishmentCreateWithoutUser__banishment_fk_adminTouser_Input, banishmentUncheckedCreateWithoutUser__banishment_fk_adminTouser_Input>
  }

  export type banishmentUpdateWithWhereUniqueWithoutUser__banishment_fk_adminTouser_Input = {
    where: banishmentWhereUniqueInput
    data: XOR<banishmentUpdateWithoutUser__banishment_fk_adminTouser_Input, banishmentUncheckedUpdateWithoutUser__banishment_fk_adminTouser_Input>
  }

  export type banishmentUpdateManyWithWhereWithoutUser__banishment_fk_adminTouser_Input = {
    where: banishmentScalarWhereInput
    data: XOR<banishmentUpdateManyMutationInput, banishmentUncheckedUpdateManyWithoutUser__banishment_fk_adminTouser_Input>
  }

  export type banishmentUpsertWithWhereUniqueWithoutUser__banishment_fk_banished_userTouser_Input = {
    where: banishmentWhereUniqueInput
    update: XOR<banishmentUpdateWithoutUser__banishment_fk_banished_userTouser_Input, banishmentUncheckedUpdateWithoutUser__banishment_fk_banished_userTouser_Input>
    create: XOR<banishmentCreateWithoutUser__banishment_fk_banished_userTouser_Input, banishmentUncheckedCreateWithoutUser__banishment_fk_banished_userTouser_Input>
  }

  export type banishmentUpdateWithWhereUniqueWithoutUser__banishment_fk_banished_userTouser_Input = {
    where: banishmentWhereUniqueInput
    data: XOR<banishmentUpdateWithoutUser__banishment_fk_banished_userTouser_Input, banishmentUncheckedUpdateWithoutUser__banishment_fk_banished_userTouser_Input>
  }

  export type banishmentUpdateManyWithWhereWithoutUser__banishment_fk_banished_userTouser_Input = {
    where: banishmentScalarWhereInput
    data: XOR<banishmentUpdateManyMutationInput, banishmentUncheckedUpdateManyWithoutUser__banishment_fk_banished_userTouser_Input>
  }

  export type role_userUpsertWithoutUser_Input = {
    update: XOR<role_userUpdateWithoutUser_Input, role_userUncheckedUpdateWithoutUser_Input>
    create: XOR<role_userCreateWithoutUser_Input, role_userUncheckedCreateWithoutUser_Input>
    where?: role_userWhereInput
  }

  export type role_userUpdateToOneWithWhereWithoutUser_Input = {
    where?: role_userWhereInput
    data: XOR<role_userUpdateWithoutUser_Input, role_userUncheckedUpdateWithoutUser_Input>
  }

  export type role_userUpdateWithoutUser_Input = {
    role_user?: StringFieldUpdateOperationsInput | string
  }

  export type role_userUncheckedUpdateWithoutUser_Input = {
    id_role_user?: IntFieldUpdateOperationsInput | number
    role_user?: StringFieldUpdateOperationsInput | string
  }

  export type banishmentCreateManyCompanyInput = {
    id_banishment?: number
    start_date: Date | string
    end_date: Date | string
    fk_banished_user?: number | null
    fk_admin: number
  }

  export type job_offerCreateManyCompanyInput = {
    id_job_offer?: number
    title: string
    description: string
    location: string
    contract_type: string
    published_at: Date | string
  }

  export type banishmentUpdateWithoutCompanyInput = {
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    user__banishment_fk_adminTouser_?: user_UpdateOneRequiredWithoutBanishment_banishment_fk_adminTouser_NestedInput
    user__banishment_fk_banished_userTouser_?: user_UpdateOneWithoutBanishment_banishment_fk_banished_userTouser_NestedInput
  }

  export type banishmentUncheckedUpdateWithoutCompanyInput = {
    id_banishment?: IntFieldUpdateOperationsInput | number
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    fk_banished_user?: NullableIntFieldUpdateOperationsInput | number | null
    fk_admin?: IntFieldUpdateOperationsInput | number
  }

  export type banishmentUncheckedUpdateManyWithoutCompanyInput = {
    id_banishment?: IntFieldUpdateOperationsInput | number
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    fk_banished_user?: NullableIntFieldUpdateOperationsInput | number | null
    fk_admin?: IntFieldUpdateOperationsInput | number
  }

  export type job_offerUpdateWithoutCompanyInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    contract_type?: StringFieldUpdateOperationsInput | string
    published_at?: DateTimeFieldUpdateOperationsInput | Date | string
    apply?: applyUpdateManyWithoutJob_offerNestedInput
  }

  export type job_offerUncheckedUpdateWithoutCompanyInput = {
    id_job_offer?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    contract_type?: StringFieldUpdateOperationsInput | string
    published_at?: DateTimeFieldUpdateOperationsInput | Date | string
    apply?: applyUncheckedUpdateManyWithoutJob_offerNestedInput
  }

  export type job_offerUncheckedUpdateManyWithoutCompanyInput = {
    id_job_offer?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    contract_type?: StringFieldUpdateOperationsInput | string
    published_at?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type applyCreateManyJob_offerInput = {
    id_user: number
    application_date: Date | string
    status: string
  }

  export type applyUpdateWithoutJob_offerInput = {
    application_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    user_?: user_UpdateOneRequiredWithoutApplyNestedInput
  }

  export type applyUncheckedUpdateWithoutJob_offerInput = {
    id_user?: IntFieldUpdateOperationsInput | number
    application_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type applyUncheckedUpdateManyWithoutJob_offerInput = {
    id_user?: IntFieldUpdateOperationsInput | number
    application_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type user_CreateManyRole_userInput = {
    id_user?: number
    firstname: string
    lastname: string
    email: string
    password: string
    created_at: Date | string
    gender?: string | null
  }

  export type user_UpdateWithoutRole_userInput = {
    firstname?: StringFieldUpdateOperationsInput | string
    lastname?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    apply?: applyUpdateManyWithoutUser_NestedInput
    banishment_banishment_fk_adminTouser_?: banishmentUpdateManyWithoutUser__banishment_fk_adminTouser_NestedInput
    banishment_banishment_fk_banished_userTouser_?: banishmentUpdateManyWithoutUser__banishment_fk_banished_userTouser_NestedInput
  }

  export type user_UncheckedUpdateWithoutRole_userInput = {
    id_user?: IntFieldUpdateOperationsInput | number
    firstname?: StringFieldUpdateOperationsInput | string
    lastname?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    gender?: NullableStringFieldUpdateOperationsInput | string | null
    apply?: applyUncheckedUpdateManyWithoutUser_NestedInput
    banishment_banishment_fk_adminTouser_?: banishmentUncheckedUpdateManyWithoutUser__banishment_fk_adminTouser_NestedInput
    banishment_banishment_fk_banished_userTouser_?: banishmentUncheckedUpdateManyWithoutUser__banishment_fk_banished_userTouser_NestedInput
  }

  export type user_UncheckedUpdateManyWithoutRole_userInput = {
    id_user?: IntFieldUpdateOperationsInput | number
    firstname?: StringFieldUpdateOperationsInput | string
    lastname?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    created_at?: DateTimeFieldUpdateOperationsInput | Date | string
    gender?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type applyCreateManyUser_Input = {
    id_job_offer: number
    application_date: Date | string
    status: string
  }

  export type banishmentCreateManyUser__banishment_fk_adminTouser_Input = {
    id_banishment?: number
    start_date: Date | string
    end_date: Date | string
    fk_banished_user?: number | null
    fk_banished_company?: number | null
  }

  export type banishmentCreateManyUser__banishment_fk_banished_userTouser_Input = {
    id_banishment?: number
    start_date: Date | string
    end_date: Date | string
    fk_banished_company?: number | null
    fk_admin: number
  }

  export type applyUpdateWithoutUser_Input = {
    application_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    job_offer?: job_offerUpdateOneRequiredWithoutApplyNestedInput
  }

  export type applyUncheckedUpdateWithoutUser_Input = {
    id_job_offer?: IntFieldUpdateOperationsInput | number
    application_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type applyUncheckedUpdateManyWithoutUser_Input = {
    id_job_offer?: IntFieldUpdateOperationsInput | number
    application_date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type banishmentUpdateWithoutUser__banishment_fk_adminTouser_Input = {
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    company?: companyUpdateOneWithoutBanishmentNestedInput
    user__banishment_fk_banished_userTouser_?: user_UpdateOneWithoutBanishment_banishment_fk_banished_userTouser_NestedInput
  }

  export type banishmentUncheckedUpdateWithoutUser__banishment_fk_adminTouser_Input = {
    id_banishment?: IntFieldUpdateOperationsInput | number
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    fk_banished_user?: NullableIntFieldUpdateOperationsInput | number | null
    fk_banished_company?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type banishmentUncheckedUpdateManyWithoutUser__banishment_fk_adminTouser_Input = {
    id_banishment?: IntFieldUpdateOperationsInput | number
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    fk_banished_user?: NullableIntFieldUpdateOperationsInput | number | null
    fk_banished_company?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type banishmentUpdateWithoutUser__banishment_fk_banished_userTouser_Input = {
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    user__banishment_fk_adminTouser_?: user_UpdateOneRequiredWithoutBanishment_banishment_fk_adminTouser_NestedInput
    company?: companyUpdateOneWithoutBanishmentNestedInput
  }

  export type banishmentUncheckedUpdateWithoutUser__banishment_fk_banished_userTouser_Input = {
    id_banishment?: IntFieldUpdateOperationsInput | number
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    fk_banished_company?: NullableIntFieldUpdateOperationsInput | number | null
    fk_admin?: IntFieldUpdateOperationsInput | number
  }

  export type banishmentUncheckedUpdateManyWithoutUser__banishment_fk_banished_userTouser_Input = {
    id_banishment?: IntFieldUpdateOperationsInput | number
    start_date?: DateTimeFieldUpdateOperationsInput | Date | string
    end_date?: DateTimeFieldUpdateOperationsInput | Date | string
    fk_banished_company?: NullableIntFieldUpdateOperationsInput | number | null
    fk_admin?: IntFieldUpdateOperationsInput | number
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}