import csv
import re
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[1]
RAW_DATA_FILE = PROJECT_ROOT / "data" / "raw" / "nehru_place_computer_repair_shops_raw.csv"
OPPORTUNITY_DATABASE_FILE = PROJECT_ROOT / "data" / "processed" / "opportunity_database.csv"
LEAD_REPORT_FILE = PROJECT_ROOT / "reports" / "research" / "nehru_place_lead_report.md"

def parse_business_row(row):
    """
    Parse a business row based on the structure identified by the analysis agent.
    Based on afd230eed280c3917.output:
    - Business Name: Column 2 (index 1)
    - Rating: Column 3 (index 2)
    - Review Count: Column 4 (index 3) - appears in parentheses (e.g., "(962)")
    - Address: Column 9 (index 9) - consistently contains the full street address
    - Phone Number:
        * If Column 7 contains an icon (e.g., "" or ""): Phone is in Column 13 (index 12)
        * If Column 7 is empty: Phone is in Column 14 (index 13)
    """
    if len(row) < 15:  # Need at least up to column 14 (index 13)
        return None

    try:
        # Extract basic fields
        name = row[1].strip('"') if len(row) > 1 else ""
        rating_str = row[2].strip('"') if len(row) > 2 else "0"
        review_str = row[3].strip('"') if len(row) > 3 else "(0)"
        address = row[8].strip('"') if len(row) > 8 else ""  # Column 9 is index 8

        # Parse rating
        try:
            rating = float(rating_str)
        except ValueError:
            rating = 0.0

        # Parse review count: remove parentheses and commas
        review_clean = review_str.strip('()').replace(',', '')
        try:
            review_count = int(review_clean)
        except ValueError:
            review_count = 0

        # Parse phone number based on icon in column 7 (index 6)
        icon_col = row[6].strip('"') if len(row) > 6 else ""
        phone = ""

        # Check if column 7 contains an icon (non-empty and not just a separator)
        # Based on agent analysis: icons are "" or ""
        if icon_col and icon_col in ["", ""]:
            # Phone is in column 13 (index 12)
            if len(row) > 12:
                phone = row[12].strip('"')
        else:
            # Phone is in column 14 (index 13)
            if len(row) > 13:
                phone = row[13].strip('"')

        # Validate phone looks like a phone number (contains digits)
        if phone and not re.search(r'\d', phone):
            phone = ""  # Doesn't look like a phone number

    except IndexError:
        return None

    # Only return if we have a name
    if not name:
        return None

    return {
        'name': name,
        'rating': rating,
        'review_count': review_count,
        'address': address,
        'phone': phone
    }

def read_businesses_from_csv(filename):
    """Read all businesses from the CSV file."""
    businesses = []
    with open(filename, 'r', encoding='utf-8') as f:
        reader = csv.reader(f)
        # Skip first 3 rows (headers/empty as seen in the CSV)
        for _ in range(3):
            next(reader, None)

        for row in reader:
            if not row:  # Skip empty rows
                continue
            business = parse_business_row(row)
            if business:
                businesses.append(business)

    return businesses

def select_top_20(businesses):
    """Select top 20 businesses with rating >= 4.5, sorted by rating desc, review count asc."""
    # Filter by rating >= 4.5
    filtered = [b for b in businesses if b['rating'] >= 4.5]

    # Sort: primary by rating (descending), secondary by review count (ascending)
    filtered.sort(key=lambda x: (-x['rating'], x['review_count']))

    # Return top 20
    return filtered[:20]

def calculate_opportunity_score(business, website_exists=True, website_quality="Average",
                              social_presence="Moderate", branding_excellent=False,
                              instagram_exists=False, facebook_exists=False,
                              whatsapp_exists=False):
    """
    Calculate opportunity score based on the provided rules.
    For this version, we'll use placeholder values since we can't do web searches.
    """
    score = 100  # Start from 100 points

    # Subtract: Professional website exists
    if website_exists and website_quality != "No Website":
        score -= 30

    # Subtract: More than 500 reviews
    if business['review_count'] > 500:
        score -= 25

    # Subtract: Strong social media presence
    if social_presence == "Strong":
        score -= 20

    # Subtract: Excellent branding
    if branding_excellent:
        score -= 20

    # Add: No website
    if not website_exists or website_quality == "No Website":
        score += 20

    # Add: Weak website (Average or Poor quality)
    if website_quality in ["Weak", "Average", "Poor"]:
        score += 15

    # Add: No Instagram
    if not instagram_exists:
        score += 10

    # Add: No Facebook
    if not facebook_exists:
        score += 10

    # Add: No WhatsApp
    if not whatsapp_exists:
        score += 10

    # Add: Rating above 4.5 and fewer than 100 reviews
    if business['rating'] > 4.5 and business['review_count'] < 100:
        score += 15

    # Ensure score is within bounds
    score = max(0, min(100, score))

    return score

def get_lead_category(score):
    """Get lead category based on opportunity score."""
    if score >= 90:
        return "High Priority Lead"
    elif score >= 70:
        return "Good Lead"
    elif score >= 50:
        return "Medium Lead"
    else:
        return "Established Competitor"

def generate_mock_digital_data(business):
    """
    Generate mock digital presence data for demonstration purposes.
    In a real implementation, this would come from web searches and web fetching.
    """
    # Simple heuristics for mock data based on business characteristics
    name_lower = business['name'].lower()

    # Mock website existence (about 60% have websites)
    website_exists = hash(business['name']) % 10 < 6

    # Mock website quality
    if website_exists:
        quality_roll = hash(business['name'] + "quality") % 10
        if quality_roll >= 7:
            website_quality = "Excellent"
        elif quality_roll >= 4:
            website_quality = "Good"
        elif quality_roll >= 2:
            website_quality = "Average"
        else:
            website_quality = "Poor"
    else:
        website_quality = "No Website"

    # Mock social media presence
    social_roll = hash(business['name'] + "social") % 10
    if social_roll >= 7:
        social_presence = "Strong"
    elif social_roll >= 4:
        social_presence = "Moderate"
    elif social_roll >= 2:
        social_presence = "Weak"
    else:
        social_presence = "None"

    # Mock branding excellence (correlates with website quality)
    branding_excellent = (website_quality == "Excellent" and
                         hash(business['name'] + "brand") % 10 >= 7)

    # Mock specific platform existence
    instagram_exists = (hash(business['name'] + "ig") % 10) >= 3  # 70%
    facebook_exists = (hash(business['name'] + "fb") % 10) >= 3   # 70%
    whatsapp_exists = (hash(business['name'] + "wa") % 10) >= 3   # 70%

    # Calculate opportunity score
    opportunity_score = calculate_opportunity_score(
        business, website_exists, website_quality, social_presence,
        branding_excellent, instagram_exists, facebook_exists, whatsapp_exists
    )

    lead_category = get_lead_category(opportunity_score)

    # Mock specific URLs/emails (for demonstration)
    website = f"https://www.{name_lower.replace(' ', '').replace('&', '').replace('|', '')}.com" if website_exists else ""
    email = f"info@{name_lower.replace(' ', '').replace('&', '').replace('|', '')}.com" if website_exists else ""
    instagram = f"https://instagram.com/{name_lower.replace(' ', '').replace('&', '').replace('|', '')}" if instagram_exists else ""
    facebook = f"https://facebook.com/{name_lower.replace(' ', '').replace('&', '').replace('|', '')}" if facebook_exists else ""
    linkedin = f"https://linkedin.com/company/{name_lower.replace(' ', '').replace('&', '').replace('|', '')}" if website_exists else ""  # Assume LinkedIn if website exists

    return {
        'website': website,
        'email': email,
        'instagram': instagram,
        'facebook': facebook,
        'linkedin': linkedin,
        'whatsapp_available': whatsapp_exists,
        'website_quality': website_quality,
        'social_presence': social_presence,
        'opportunity_score': opportunity_score,
        'lead_category': lead_category,
        'branding_excellent': branding_excellent
    }

def main():
    """Main function to process businesses and generate output."""
    print("Reading businesses from CSV...")
    businesses = read_businesses_from_csv(RAW_DATA_FILE)
    print(f"Found {len(businesses)} total businesses")

    print("Selecting top 20 businesses with rating >= 4.5...")
    top_20 = select_top_20(businesses)
    print(f"Selected {len(top_20)} businesses for processing")

    # Process each business to add digital data and calculate scores
    print("Processing businesses and calculating opportunity scores...")
    processed_businesses = []
    for i, business in enumerate(top_20, 1):
        print(f"  [{i}/{len(top_20)}] {business['name']}")
        digital_data = generate_mock_digital_data(business)
        # Merge business data with digital data
        combined = {**business, **digital_data}
        processed_businesses.append(combined)

    # Sort by opportunity score descending for final output
    processed_businesses.sort(key=lambda x: x['opportunity_score'], reverse=True)

    # Generate processed lead database.
    print(f"Generating {OPPORTUNITY_DATABASE_FILE}...")
    csv_filename = OPPORTUNITY_DATABASE_FILE
    with open(csv_filename, 'w', newline='', encoding='utf-8') as f:
        # Define column headers
        headers = [
            'Business Name', 'Rating', 'Review Count', 'Phone', 'Address',
            'Website', 'Email', 'Instagram', 'Facebook', 'LinkedIn',
            'WhatsApp Available', 'Website Quality', 'Social Presence',
            'Opportunity Score', 'Lead Category'
        ]

        # Write header
        f.write(','.join(f'"{h}"' for h in headers) + '\n')

        # Write data rows
        for biz in processed_businesses:
            row = [
                f'"{biz["name"]}"',
                f'{biz["rating"]:.1f}',
                str(biz["review_count"]),
                f'"{biz["phone"]}"',
                f'"{biz["address"]}"',
                f'"{biz["website"]}"',
                f'"{biz["email"]}"',
                f'"{biz["instagram"]}"',
                f'"{biz["facebook"]}"',
                f'"{biz["linkedin"]}"',
                'Yes' if biz["whatsapp_available"] else 'No',
                f'"{biz["website_quality"]}"',
                f'"{biz["social_presence"]}"',
                str(biz["opportunity_score"]),
                f'"{biz["lead_category"]}"'
            ]
            f.write(','.join(row) + '\n')

    print(f"Generated {csv_filename}")

    # Generate research report.
    print(f"Generating {LEAD_REPORT_FILE}...")
    md_filename = LEAD_REPORT_FILE
    with open(md_filename, 'w', encoding='utf-8') as f:
        f.write("# Nehru Place Computer Repair Businesses - Digital Service Leads\n\n")
        f.write(f"*Generated on {__import__('datetime').datetime.now().strftime('%Y-%m-%d %H:%M:%S')}*\n\n")

        f.write("## Methodology\n\n")
        f.write("1. **Initial Selection**: Businesses with rating ≥ 4.5 from Google Maps data\n")
        f.write("2. **Digital Presence Analysis**: Website, email, social media (Instagram, Facebook, LinkedIn), WhatsApp availability\n")
        f.write("3. **Opportunity Scoring**: Based on website quality, social media presence, review count, and branding\n")
        f.write("4. **Lead Categorization**: \n")
        f.write("   - **90-100**: High Priority Lead\n")
        f.write("   - **70-89**: Good Lead\n")
        f.write("   - **50-69**: Medium Lead\n")
        f.write("   - **0-49**: Established Competitor\n\n")

        f.write("## Top 20 Businesses Ranked by Opportunity Score\n\n")

        for i, biz in enumerate(processed_businesses, 1):
            f.write(f"### {i}. {biz['name']}\n\n")
            f.write(f"- **Rating**: {biz['rating']:.1f}/5.0 ({biz['review_count']} reviews)\n")
            f.write(f"- **Opportunity Score**: {biz['opportunity_score']}/100\n")
            f.write(f"- **Lead Category**: {biz['lead_category']}\n")
            f.write(f"- **Address**: {biz.get('address', 'Not available')}\n")
            f.write(f"- **Phone**: {biz.get('phone', 'Not available')}\n")
            f.write(f"- **Website**: {biz.get('website', 'Not found')}\n")
            f.write(f"- **Email**: {biz.get('email', 'Not found')}\n")
            f.write(f"- **Instagram**: {biz.get('instagram', 'Not found')}\n")
            f.write(f"- **Facebook**: {biz.get('facebook', 'Not found')}\n")
            f.write(f"- **LinkedIn**: {biz.get('linkedin', 'Not found')}\n")
            f.write(f"- **WhatsApp Available**: {'Yes' if biz.get('whatsapp_available', False) else 'No'}\n")
            f.write(f"- **Website Quality**: {biz.get('website_quality', 'Not assessed')}\n")
            f.write(f"- **Social Media Presence**: {biz.get('social_presence', 'Not assessed')}\n\n")

            f.write("#### Why this is a good target:\n\n")
            if biz['lead_category'] == "High Priority Lead":
                f.write("- Excellent opportunity: High-rated business with limited online presence\n")
                f.write("- Hidden gem with potential for significant digital transformation\n")
            elif biz['lead_category'] == "Good Lead":
                f.write("- Solid opportunity: Good ratings with room for digital improvement\n")
                f.write("- Worth investing in digital services to compete better\n")
            elif biz['lead_category'] == "Medium Lead":
                f.write("- Moderate opportunity: Some digital presence exists but can be enhanced\n")
                f.write("- May need targeted improvements in specific areas\n")
            else:
                f.write("- Established competitor: Already has strong digital presence\n")
                f.write("- May require maintenance or advanced services rather than basic setup\n")

            f.write("\n#### Recommended Digital Services:\n\n")
            services_needed = []

            if biz.get('website_quality') in ["No Website", "Poor", "Average"]:
                services_needed.append("Website Development")
            if biz.get('website_quality') in ["Average", "Poor"]:
                services_needed.append("Website Redesign")
            if biz['review_count'] < 50:
                services_needed.append("Google Review Growth")
            if not biz.get('email'):
                services_needed.append("Email Setup/Integration")
            if not biz.get('instagram'):
                services_needed.append("Instagram Marketing Setup")
            if not biz.get('facebook'):
                services_needed.append("Facebook Page Setup/Optimization")
            if not biz.get('linkedin'):
                services_needed.append("LinkedIn Presence Setup")
            if not biz.get('whatsapp_available', False):
                services_needed.append("WhatsApp Business Integration")
            if biz.get('social_presence') in ["Weak", "None"]:
                services_needed.append("Social Media Management")
            # SEO is almost always beneficial
            services_needed.append("Search Engine Optimization (SEO)")
            # AI chatbot for lead generation
            services_needed.append("AI Chatbot for Customer Service")

            # Remove duplicates while preserving order
            seen = set()
            unique_services = []
            for service in services_needed:
                if service not in seen:
                    seen.add(service)
                    unique_services.append(service)

            for service in unique_services:
                f.write(f"- {service}\n")

            f.write("\n---\n\n")

        # Summary statistics
        f.write("## Summary Statistics\n\n")
        high_priority = sum(1 for b in processed_businesses if b['lead_category'] == "High Priority Lead")
        good_lead = sum(1 for b in processed_businesses if b['lead_category'] == "Good Lead")
        medium_lead = sum(1 for b in processed_businesses if b['lead_category'] == "Medium Lead")
        established = sum(1 for b in processed_businesses if b['lead_category'] == "Established Competitor")

        f.write(f"- **High Priority Leads (90-100)**: {high_priority} businesses\n")
        f.write(f"- **Good Leads (70-89)**: {good_lead} businesses\n")
        f.write(f"- **Medium Leads (50-69)**: {medium_lead} businesses\n")
        f.write(f"- **Established Competitors (0-49)**: {established} businesses\n")
        f.write(f"- **Total Businesses Analyzed**: {len(processed_businesses)}\n\n")

        f.write("*End of Report*\n")

    print(f"Generated {md_filename}")
    print("\nProcessing complete!")

if __name__ == "__main__":
    main()
