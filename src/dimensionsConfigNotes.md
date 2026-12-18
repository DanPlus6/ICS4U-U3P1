- std 125cm x 60cm
- big ui outer margin:

  - w1 total = 30cm/125cm = 1/25
  - w1 = 10cm/125cm = 2/25
  - h1 total = 12cm/60cm = 1/5
  - h1 = 6cm/60cm = 1/10
- big ui dimensions:

  - inventory dim:

    - hi = 50cm/60cm ~= 48cm/60cm = 4/5
    - hit = 6/60 = 1/10
    - hm = 12/60 = 1/5
    - wi = 18cm/125cm
    - wit = 6/125
    - wm = 14/125
    - wis = 2/125
    - his = 2/60 = 1/30
      - w/ menu: 32/(6+2) = 32/8 = 4 items vert
      - w/o menu, not account first top margin: 48/6+2 = 48/6 = 6 items vert
      - w/o menu, account top margin: 46/(6+2) = 46/8 = 5R6cm items vert
      - w/o menu, account top margin but with 1 space = (48-1)/(6+1) = 47/7 = 6R5cm items vert
  - simulation world:

    - wg = 77/125 OR 78/**126 (change std width to 126cm)**
    - cell
      - 6 sz entity --> 77/6 = 12R5cm cells horiz, 48/6 = 8 cell vert
      - 7sz entity --> 77/7 = 11 cells horiz, 48/7 = 6R6cm cell vert

- idea: expansion-remainder space allocation
    - edge elements and margins can expand downwards to fill space
    - our implementation focuses on expanding spatial grid
    - spacial grid width expand right to fill
