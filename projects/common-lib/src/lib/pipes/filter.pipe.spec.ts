import { FilterPipe } from './filter.pipe';

describe('FilterPipe', () => {
  it('create an instance', () => {
    const pipe = new FilterPipe();
    expect(pipe).toBeTruthy();
  });
  it('should transform', () => {
    const pipe = new FilterPipe();
    expect(pipe.transform([{name: 'ab'}, {name: 'cd'}], 'name', 'a')).toEqual([{ name: 'ab' }]);
    expect(pipe.transform([{name: 'ab'}, {name: 'cd'}], 'name', null)).toEqual([{name: 'ab'}, {name: 'cd'}]);
    expect(pipe.transform(null, 'name', 'a')).toEqual([]);
  });
});
