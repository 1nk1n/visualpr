import { describe, it } from 'vitest';
import { expectTypeOf } from 'expect-type';
import type { DeepReadonly, PickedByType, EventHandlers } from '../types';

describe('DeepReadonly', () => {
  it('делает все свойства readonly', () => {
    type User = {
      name: string;
      age: number;
      email: string;
      isActive: boolean;
    };

    type ReadonlyUser = DeepReadonly<User>;

    expectTypeOf<ReadonlyUser>().toEqualTypeOf<{
      readonly name: string;
      readonly age: number;
      readonly email: string;
      readonly isActive: boolean;
    }>();
  });

  it('рекурсивно работает с вложенными объектами', () => {
    type UserWithAddress = {
      name: string;
      age: number;
      email: string;
      isActive: boolean;
      address: {
        city: string;
        street: string;
      };
    };

    type ReadonlyUserWithAddress = DeepReadonly<UserWithAddress>;

    expectTypeOf<ReadonlyUserWithAddress>().toEqualTypeOf<{
      readonly name: string;
      readonly age: number;
      readonly email: string;
      readonly isActive: boolean;
      readonly address: {
        readonly city: string;
        readonly street: string;
      };
    }>();
  });
});

describe('PickedByType', () => {
  it('выбирает свойства типа string', () => {
    type User = {
      name: string;
      age: number;
      email: string;
      isActive: boolean;
    };

    type StringProps = PickedByType<User, string>;

    expectTypeOf<StringProps>().toEqualTypeOf<{
      name: string;
      email: string;
    }>();
  });

  it('выбирает свойства типа number', () => {
    type User = {
      name: string;
      age: number;
      email: string;
      isActive: boolean;
    };

    type NumberProps = PickedByType<User, number>;

    expectTypeOf<NumberProps>().toEqualTypeOf<{
      age: number;
    }>();
  });

  it('выбирает свойства типа boolean', () => {
    type User = {
      name: string;
      age: number;
      email: string;
      isActive: boolean;
    };

    type BooleanProps = PickedByType<User, boolean>;

    expectTypeOf<BooleanProps>().toEqualTypeOf<{
      isActive: boolean;
    }>();
  });
});

describe('EventHandlers', () => {
  it('генерирует on-обработчики из событий', () => {
    type UserEvents = {
      login: { userId: string; timestamp: Date };
      logout: { userId: string };
      profileUpdate: { name?: string; email?: string };
      toggleActive: { isActive: boolean };
    };

    type Handlers = EventHandlers<UserEvents>;

    expectTypeOf<Handlers>().toEqualTypeOf<{
      onLogin: (payload: { userId: string; timestamp: Date }) => void;
      onLogout: (payload: { userId: string }) => void;
      onProfileUpdate: (payload: { name?: string; email?: string }) => void;
      onToggleActive: (payload: { isActive: boolean }) => void;
    }>();
  });
});