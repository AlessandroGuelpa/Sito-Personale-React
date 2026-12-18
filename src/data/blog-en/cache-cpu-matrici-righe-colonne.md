In a C matrix stored in row-major order, reading consecutive elements within a row tends to make better use of the CPU cache. When the cache loads a line, it makes several neighbouring elements available together. Traversing the matrix by columns jumps to a different row at each access. If the lines are evicted before the next column needs them, the cache has to load them again.

The two traversals can read the same elements, perform the same number of additions and have the same complexity. Predicting a performance difference also requires knowing the distance in bytes between consecutive reads, called the *stride*.

## How many bytes separate two reads?

Take a **128 × 128** matrix of `uint32_t` values on a machine with 8-bit bytes. Each element takes 4 bytes and each row takes **512**. In C, for a matrix declared as an array of arrays, the rightmost index moves along contiguous elements. Moving from `a[r][c]` to `a[r][c + 1]` therefore advances by 4 bytes. Moving to `a[r + 1][c]` advances by 512 bytes.

To verify that the two traversals do the same work, initialise each cell with `a[r][c] = r + c`. Both functions below should return **2,080,768**. They use a 64-bit accumulator and receive the same pre-initialised matrix.

~~~c
#include <stdint.h>

enum { SIDE = 128 };

uint64_t sum_rows(uint32_t a[SIDE][SIDE]) {
    uint64_t sum = 0;
    for (unsigned r = 0; r < SIDE; ++r)
        for (unsigned c = 0; c < SIDE; ++c)
            sum += a[r][c];
    return sum;
}

uint64_t sum_columns(uint32_t a[SIDE][SIDE]) {
    uint64_t sum = 0;
    for (unsigned c = 0; c < SIDE; ++c)
        for (unsigned r = 0; r < SIDE; ++r)
            sum += a[r][c];
    return sum;
}
~~~

## Count line loads in a simplified cache

Assume the matrix starts on a cache-line boundary and the cache starts empty for each traversal. Use **64-byte** lines and a capacity of **64 lines**. Any line can occupy any slot. When the cache fills up, it evicts the least recently used line. Ignore prefetching, subsequent cache levels and accesses unrelated to the matrix. These assumptions isolate the mechanism.

In row order, a line holds **16 consecutive elements**. The first access loads it and the next 15 find the data already present. The matrix has 16,384 elements, so the traversal requires **1,024 line loads**.

In column order, each column visits 128 different lines, one for each row. Within each row, the first 16 columns share a line, but between two accesses to the same line the traversal touches 127 other lines. With only 64 slots, the line has already been evicted by the time it is needed again. The model therefore gives **16,384 line loads**, one per element.

The 16-to-1 ratio describes line loads in this cache model. On a real CPU, an access that misses the first level may find its line in a later level. Prefetching can bring it in early, and the compiler can change the order in which the loops actually run. The timing ratio needs to be measured.

## Try the case where the difference disappears

In the model, limit both traversals to the first **32 rows**, keeping 128 columns per row. During the column-wise traversal, the 32 lines needed for a group of 16 columns now all stay in cache. The count falls to **256 line loads for each traversal**: 32 rows times 8 distinct lines per row.

To measure on a real machine, prepare the input before starting the timer, make sure the results are used, and compile both functions with the same options. Repeat the comparison with different matrix sizes. The [guide to reproducible Ruby benchmarks](/blog/ruby-benchmark-misurare) shows how to alternate the execution order and compare repeated measurements. If the timings are close, inspect the generated code before attributing the result to the cache.

## Sources

- [ISO/IEC JTC1/SC22/WG14 — layout of multidimensional arrays in C](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf#page=98)
- [Intel — optimisation reference manual, locality and loop order](https://cdrdv2-public.intel.com/821612/248966-Optimization-Reference-Manual-V1-050.pdf#page=148)
