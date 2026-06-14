import csv
import re

def extract_business_data(row):
    """
    Extract business data from a CSV row.
    Expected format:
    [0]: Google Maps URL
    [1]: Business Name
    [2]: Rating (string like "4.8")
    [3]: Review count (string like "(962)" or "(2,144)")
    [4]: Category
    [5..n]: Separators and other fields
    """
    if len(row) < 5:
        return None

    # Extract basic fields
    url = row[0].strip('"')
    name = row[1].strip('"')

    # Parse rating
    try:
        rating = float(row[2])
    except ValueError:
        rating = 0.0

    # Parse review count: remove parentheses and commas
    review_str = row[3].strip('"')
    # Remove parentheses
    review_str = review_str.strip('()')
    # Remove commas
    review_str = review_str.replace(',', '')
    try:
        review_count = int(review_str)
    except ValueError:
        review_count = 0

    # Now parse address and phone from remaining columns
    # Start from column 5 (index 5)
    sep_chars = {'·', '', '', ''}  # separator characters

    i = 5
    # Skip separators
    while i < len(row) and row[i] in sep_chars:
        i += 1

    # Now i should point to address or category again?
    # Actually, after the initial category at index 4, we might have more category-like fields?
    # Let's check: in row 4, index 4 is "Computer repair service", then index 5 is "·", 6 is "", 7 is "·", 8 is address
    # So we've skipped the separators, now we should be at address

    # But wait, in some rows there might be duplicate category? Let's just take the next non-separator as address
    if i < len(row):
        address = row[i].strip('"')
        i += 1
    else:
        address = ""

    # Skip any additional separators after address
    while i < len(row) and row[i] in sep_chars:
        i += 1

    # Next should be status (usually "Open")
    # We'll skip it for now
    if i < len(row):
        # status = row[i].strip('"')
        i += 1

    # Skip separators after status
    while i < len(row) and row[i] in sep_chars:
        i += 1

    # Next should be hours
    if i < len(row):
        # hours = row[i].strip('"')
        i += 1

    # Skip separators after hours
    while i < len(row) and row[i] in sep_chars:
        i += 1

    # Next should be phone number
    if i < len(row):
        phone = row[i].strip('"')
        # Validate that it looks like a phone number (contains digits and space)
        if not re.search(r'\d', phone) or len(phone) < 5:
            phone = ""  # Doesn't look like a phone
    else:
        phone = ""

    return {
        'url': url,
        'name': name,
        'rating': rating,
        'review_count': review_count,
        'address': address,
        'phone': phone
    }

def parse_csv(filepath):
    """Parse the CSV file and return list of business dictionaries."""
    businesses = []
    with open(filepath, 'r', encoding='utf-8') as f:
        reader = csv.reader(f)
        # Skip first 3 rows (headers/empty)
        for _ in range(3):
            next(reader, None)

        for row_num, row in enumerate(reader, start=4):
            if not row:  # skip empty rows
                continue
            data = extract_business_data(row)
            if data and data['name']:  # only add if we got a name
                data['row_num'] = row_num
                businesses.append(data)

    return businesses

if __name__ == "__main__":
    # Test the parser
    businesses = parse_csv("Nehru Place Computer repair shops RAW DATA.csv")
    print(f"Found {len(businesses)} businesses")

    # Show first 5
    for i, b in enumerate(businesses[:5]):
        print(f"{i+1}. {b['name']}: Rating={b['rating']}, Reviews={b['review_count']}, Address={b['address'][:50]}..., Phone={b['phone']}")

    # Show stats
    ratings = [b['rating'] for b in businesses]
    reviews = [b['review_count'] for b in businesses]
    print(f"\nRating stats: min={min(ratings):.1f}, max={max(ratings):.1f}, mean={sum(ratings)/len(ratings):.1f}")
    print(f"Review count stats: min={min(reviews)}, max={max(reviews)}, mean={sum(reviews)/len(reviews):.0f}")

    # Count businesses with rating >= 4.5
    high_rating = [b for b in businesses if b['rating'] >= 4.5]
    print(f"\nBusinesses with rating >= 4.5: {len(high_rating)}")

    # Of those, with review count < 100
    low_reviews = [b for b in high_rating if b['review_count'] < 100]
    print(f"Businesses with rating >= 4.5 and review count < 100: {len(low_reviews)}")